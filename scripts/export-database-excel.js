import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import pkg from '@prisma/client';
import XLSX from 'xlsx';

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const EXCEL_MAX_ROWS = 1_048_576;
const DATA_ROWS_PER_SHEET = EXCEL_MAX_ROWS - 1;
const EXCEL_MAX_CELL_CHARS = 32_767;
const LONG_VALUE_CHUNK_CHARS = 32_000;
const REQUIRED_DATABASE = 'sanc_db';
const REDACTED = '[REDACTED: rerun with --include-sensitive]';
const SENSITIVE_COLUMNS = new Map([
  ['User', new Set(['password'])],
]);

const timestamp = () => new Date().toISOString().replace(/[:.]/g, '-');
const defaultOutput = () => path.resolve('database-exports', `sanc-db-${timestamp()}.xlsx`);
const quoteIdentifier = (value) => `"${String(value).replace(/"/g, '""')}"`;

const validateDatabaseUrl = () => {
  const raw = String(process.env.DATABASE_URL || '').trim();
  if (!raw) throw new Error('DATABASE_URL is missing from the environment or backend .env file.');

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('DATABASE_URL is not a valid PostgreSQL connection string.');
  }
  if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error('DATABASE_URL must use the postgres:// or postgresql:// protocol.');
  }

  const database = decodeURIComponent(parsed.pathname.replace(/^\/+|\/+$/g, ''));
  if (database !== REQUIRED_DATABASE) {
    throw new Error(
      `Refusing to export database "${database || '(missing)'}"; DATABASE_URL must target "${REQUIRED_DATABASE}".`
    );
  }
};

const usage = () => {
  console.log(`Usage: npm run export:excel -- [options]

Options:
  --output <path>       Destination .xlsx file
  --schema <name>       PostgreSQL schema to export (default: public)
  --include-sensitive  Include password hashes and other protected fields
  --force              Overwrite an existing output file
  --help                Show this help

Examples:
  npm run export:excel
  npm run export:excel -- --output /secure/backups/sanc.xlsx
  npm run export:excel -- --include-sensitive --output /secure/backups/sanc-full.xlsx`);
};

const parseArgs = (args) => {
  const options = {
    output: defaultOutput(),
    schema: 'public',
    includeSensitive: false,
    force: false,
  };

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === '--help' || argument === '-h') return { ...options, help: true };
    if (argument === '--include-sensitive') options.includeSensitive = true;
    else if (argument === '--force') options.force = true;
    else if (argument === '--output') {
      if (!args[index + 1]) throw new Error('--output requires a path');
      options.output = path.resolve(args[++index]);
    } else if (argument === '--schema') {
      if (!args[index + 1]) throw new Error('--schema requires a name');
      options.schema = args[++index];
    } else {
      throw new Error(`Unknown option: ${argument}`);
    }
  }

  if (!options.output.toLowerCase().endsWith('.xlsx')) options.output += '.xlsx';
  return options;
};

const uniqueSheetName = (requested, usedNames) => {
  const clean = String(requested || 'Sheet')
    .replace(/[\\/?*:[\]]/g, '-')
    .replace(/^'+|'+$/g, '') || 'Sheet';
  const base = clean.slice(0, 31);
  let name = base;
  let copy = 2;
  while (usedNames.has(name.toLowerCase())) {
    const suffix = `-${copy++}`;
    name = `${base.slice(0, 31 - suffix.length)}${suffix}`;
  }
  usedNames.add(name.toLowerCase());
  return name;
};

const serializedValue = (value) => {
  if (value === null || value === undefined) return value;
  if (typeof value === 'bigint') return value.toString();
  if (Buffer.isBuffer(value)) return `base64:${value.toString('base64')}`;
  if (value instanceof Date) return value;
  if (typeof value === 'object') return JSON.stringify(value);
  return value;
};

const rowIdentity = (row, primaryKeyColumns, fallbackIndex) => {
  if (!primaryKeyColumns.length) return `row:${fallbackIndex + 1}`;
  return primaryKeyColumns
    .map((column) => `${column}=${String(row[column] ?? '')}`)
    .join(',');
};

const prepareRows = ({ table, rows, columns, primaryKeyColumns, includeSensitive, longValues }) =>
  rows.map((row, rowIndex) => {
    const result = {};
    const identity = rowIdentity(row, primaryKeyColumns, rowIndex);
    for (const column of columns) {
      const isSensitive = SENSITIVE_COLUMNS.get(table)?.has(column);
      let value = isSensitive && !includeSensitive ? REDACTED : serializedValue(row[column]);

      if (typeof value === 'string' && value.length > EXCEL_MAX_CELL_CHARS) {
        const reference = `${table}:${identity}:${column}`;
        for (let offset = 0, part = 1; offset < value.length; offset += LONG_VALUE_CHUNK_CHARS, part += 1) {
          longValues.push({
            reference,
            table,
            row: identity,
            column,
            part,
            value: value.slice(offset, offset + LONG_VALUE_CHUNK_CHARS),
          });
        }
        value = `[LONG VALUE: see __LongValues, reference ${reference}]`;
      }
      result[column] = value;
    }
    return result;
  });

const appendRows = ({ workbook, usedNames, requestedName, rows, columns }) => {
  const chunks = Math.max(1, Math.ceil(rows.length / DATA_ROWS_PER_SHEET));
  for (let index = 0; index < chunks; index += 1) {
    const chunk = rows.slice(index * DATA_ROWS_PER_SHEET, (index + 1) * DATA_ROWS_PER_SHEET);
    const sheet = chunk.length
      ? XLSX.utils.json_to_sheet(chunk, { header: columns, dateNF: 'yyyy-mm-dd hh:mm:ss' })
      : XLSX.utils.aoa_to_sheet([columns]);
    sheet['!autofilter'] = { ref: sheet['!ref'] || 'A1:A1' };
    const suffix = chunks > 1 ? `-${index + 1}` : '';
    XLSX.utils.book_append_sheet(
      workbook,
      sheet,
      uniqueSheetName(`${requestedName}${suffix}`, usedNames)
    );
  }
};

const exportWorkbook = async (options) => {
  validateDatabaseUrl();
  const workbook = XLSX.utils.book_new();
  const usedNames = new Set();
  const longValues = [];
  const summary = [];

  const result = await prisma.$transaction(async (tx) => {
    await tx.$executeRawUnsafe('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ, READ ONLY');
    const [database] = await tx.$queryRawUnsafe(
      'SELECT current_database() AS database, current_user AS role'
    );
    if (database.database !== REQUIRED_DATABASE) {
      throw new Error(
        `Connected to "${database.database}" instead of required database "${REQUIRED_DATABASE}".`
      );
    }
    const tables = await tx.$queryRaw`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = ${options.schema}
        AND table_type = 'BASE TABLE'
      ORDER BY table_name
    `;

    for (const { table_name: table } of tables) {
      const columnRows = await tx.$queryRaw`
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = ${options.schema}
          AND table_name = ${table}
        ORDER BY ordinal_position
      `;
      const primaryKeyRows = await tx.$queryRaw`
        SELECT attribute.attname AS column_name
        FROM pg_index index_info
        JOIN pg_class table_info ON table_info.oid = index_info.indrelid
        JOIN pg_namespace namespace_info ON namespace_info.oid = table_info.relnamespace
        JOIN pg_attribute attribute
          ON attribute.attrelid = table_info.oid
         AND attribute.attnum = ANY(index_info.indkey)
        WHERE namespace_info.nspname = ${options.schema}
          AND table_info.relname = ${table}
          AND index_info.indisprimary
        ORDER BY array_position(index_info.indkey::smallint[], attribute.attnum::smallint)
      `;
      const columns = columnRows.map((entry) => entry.column_name);
      const primaryKeyColumns = primaryKeyRows.map((entry) => entry.column_name);
      const orderBy = primaryKeyColumns.length
        ? ` ORDER BY ${primaryKeyColumns.map(quoteIdentifier).join(', ')}`
        : '';
      const rows = await tx.$queryRawUnsafe(
        `SELECT * FROM ${quoteIdentifier(options.schema)}.${quoteIdentifier(table)}${orderBy}`
      );
      const prepared = prepareRows({
        table,
        rows,
        columns,
        primaryKeyColumns,
        includeSensitive: options.includeSensitive,
        longValues,
      });
      appendRows({ workbook, usedNames, requestedName: table, rows: prepared, columns });
      summary.push({ table, rows: rows.length, columns: columns.length });
      console.log(`Exported ${table}: ${rows.length} rows`);
    }

    return { database, tableCount: tables.length };
  }, { maxWait: 60_000, timeout: 30 * 60_000 });

  if (longValues.length) {
    appendRows({
      workbook,
      usedNames,
      requestedName: '__LongValues',
      rows: longValues,
      columns: ['reference', 'table', 'row', 'column', 'part', 'value'],
    });
  }

  const metadata = [
    { property: 'Exported at', value: new Date().toISOString() },
    { property: 'Database', value: result.database.database },
    { property: 'Database role', value: result.database.role },
    { property: 'Schema', value: options.schema },
    { property: 'Tables', value: result.tableCount },
    { property: 'Sensitive fields included', value: options.includeSensitive ? 'yes' : 'no' },
    { property: 'Long-value chunks', value: longValues.length },
    ...summary.map((entry) => ({
      property: `Table ${entry.table}`,
      value: `${entry.rows} rows, ${entry.columns} columns`,
    })),
  ];
  const metadataSheet = XLSX.utils.json_to_sheet(metadata, { header: ['property', 'value'] });
  XLSX.utils.book_append_sheet(
    workbook,
    metadataSheet,
    uniqueSheetName('__ExportInfo', usedNames)
  );

  await fs.mkdir(path.dirname(options.output), { recursive: true, mode: 0o700 });
  if (!options.force) {
    try {
      await fs.access(options.output);
      throw new Error(`Output already exists: ${options.output}. Use --force to overwrite it.`);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  const contents = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx', compression: true });
  await fs.writeFile(options.output, contents, { mode: 0o600, flag: options.force ? 'w' : 'wx' });
  console.log(`Excel export written to ${options.output}`);
  console.log(`Tables: ${result.tableCount}; long-value chunks: ${longValues.length}`);
};

let exitCode = 0;
try {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) usage();
  else await exportWorkbook(options);
} catch (error) {
  exitCode = 1;
  console.error(`Database export failed: ${error.message}`);
} finally {
  await prisma.$disconnect();
}
process.exitCode = exitCode;
