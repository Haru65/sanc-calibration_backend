import { once } from 'node:events';
import fs from 'node:fs';

const table = (() => {
  const values = new Uint32Array(256);
  for (let index = 0; index < 256; index += 1) {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    values[index] = value >>> 0;
  }
  return values;
})();

const updateCrc = (current, buffer) => {
  let crc = current;
  for (const byte of buffer) crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return crc;
};

const stamp = (date = new Date()) => ({
  time: ((date.getHours() & 0x1f) << 11) | ((date.getMinutes() & 0x3f) << 5) | Math.floor(date.getSeconds() / 2),
  date: ((Math.max(date.getFullYear(), 1980) - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
});

const sanitizeEntry = (name) => String(name || 'certificate.pdf')
  .replace(/\\/g, '/')
  .split('/').pop()
  .replace(/[<>:"|?*\x00-\x1f]/g, '-')
  .replace(/^\.+/, '') || 'certificate.pdf';

export class FileZipWriter {
  constructor(filename, { onBytes } = {}) {
    this.output = fs.createWriteStream(filename, { flags: 'wx', mode: 0o640 });
    this.outputError = null;
    this.output.once('error', (error) => { this.outputError = error; });
    this.entries = [];
    this.names = new Set();
    this.offset = 0;
    this.stamp = stamp();
    this.onBytes = onBytes;
  }

  async write(buffer) {
    if (this.outputError) throw this.outputError;
    if (!this.output.write(buffer)) await once(this.output, 'drain');
    this.offset += buffer.length;
    if (this.onBytes) await this.onBytes(this.offset);
  }

  uniqueName(requested) {
    const clean = sanitizeEntry(requested);
    const dot = clean.toLowerCase().endsWith('.pdf') ? clean.slice(0, -4) : clean;
    let name = `${dot}.pdf`;
    let copy = 2;
    while (this.names.has(name.toLowerCase())) name = `${dot}-${copy++}.pdf`;
    this.names.add(name.toLowerCase());
    return name;
  }

  async addFile(requestedName, filename) {
    const nameBytes = Buffer.from(this.uniqueName(requestedName), 'utf8');
    const localOffset = this.offset;
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(0x808, 6); // UTF-8 and trailing data descriptor.
    header.writeUInt16LE(0, 8); // PDFs are already compressed; store without recompressing.
    header.writeUInt16LE(this.stamp.time, 10);
    header.writeUInt16LE(this.stamp.date, 12);
    header.writeUInt16LE(nameBytes.length, 26);
    await this.write(header);
    await this.write(nameBytes);

    let crc = 0xffffffff;
    let size = 0;
    for await (const chunk of fs.createReadStream(filename)) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      crc = updateCrc(crc, buffer);
      size += buffer.length;
      if (size > 0xffffffff) throw new Error('ZIP entry exceeds the 4 GB safety limit');
      await this.write(buffer);
    }
    crc = (crc ^ 0xffffffff) >>> 0;
    const descriptor = Buffer.alloc(16);
    descriptor.writeUInt32LE(0x08074b50, 0);
    descriptor.writeUInt32LE(crc, 4);
    descriptor.writeUInt32LE(size, 8);
    descriptor.writeUInt32LE(size, 12);
    await this.write(descriptor);
    this.entries.push({ nameBytes, localOffset, crc, size });
  }

  async finish() {
    const centralOffset = this.offset;
    for (const entry of this.entries) {
      const header = Buffer.alloc(46);
      header.writeUInt32LE(0x02014b50, 0);
      header.writeUInt16LE(20, 4);
      header.writeUInt16LE(20, 6);
      header.writeUInt16LE(0x808, 8);
      header.writeUInt16LE(0, 10);
      header.writeUInt16LE(this.stamp.time, 12);
      header.writeUInt16LE(this.stamp.date, 14);
      header.writeUInt32LE(entry.crc, 16);
      header.writeUInt32LE(entry.size, 20);
      header.writeUInt32LE(entry.size, 24);
      header.writeUInt16LE(entry.nameBytes.length, 28);
      header.writeUInt32LE(entry.localOffset, 42);
      await this.write(header);
      await this.write(entry.nameBytes);
    }
    const centralSize = this.offset - centralOffset;
    if (this.entries.length > 0xffff || this.offset > 0xffffffff) throw new Error('Archive exceeds ZIP32 safety limits');
    const footer = Buffer.alloc(22);
    footer.writeUInt32LE(0x06054b50, 0);
    footer.writeUInt16LE(this.entries.length, 8);
    footer.writeUInt16LE(this.entries.length, 10);
    footer.writeUInt32LE(centralSize, 12);
    footer.writeUInt32LE(centralOffset, 16);
    await this.write(footer);
    this.output.end();
    await once(this.output, 'close');
  }

  destroy(error) {
    this.output.destroy(error);
  }
}
