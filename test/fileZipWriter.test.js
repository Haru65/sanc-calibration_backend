import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { FileZipWriter } from '../src/services/fileZipWriter.js';

test('streams files into a valid stored ZIP without path traversal or duplicate names', async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'sanc-zip-'));
  const source = path.join(directory, 'source.pdf');
  const output = path.join(directory, 'archive.zip');
  try {
    await fs.writeFile(source, Buffer.from('%PDF-1.4\nfixture\n'));
    const zip = new FileZipWriter(output);
    await zip.addFile('../certificate.pdf', source);
    await zip.addFile('certificate.pdf', source);
    await zip.finish();
    const data = await fs.readFile(output);
    assert.equal(data.readUInt32LE(0), 0x04034b50);
    assert.equal(data.readUInt32LE(data.length - 22), 0x06054b50);
    assert.equal(data.readUInt16LE(data.length - 12), 2);
    assert.match(data.toString('latin1'), /certificate-2\.pdf/);
    assert.doesNotMatch(data.toString('latin1'), /\.\.\//);
    const unzip = spawnSync('unzip', ['-t', output], { encoding: 'utf8' });
    if (!unzip.error || unzip.error.code !== 'ENOENT') {
      assert.equal(unzip.status, 0, unzip.stderr || unzip.stdout);
    }
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});
