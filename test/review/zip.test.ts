// @vitest-environment node
// Node's `Blob` has `arrayBuffer()`, which the zip writer reads screenshots with; jsdom's does not.
import { crc32 } from 'node:zlib';

import { describe, expect, it } from 'vitest';

import { zip } from '@/src/review/core/zip';

interface Entry {
  name: string;
  data: Uint8Array;
  crc: number;
}

/** Every entry of a stored (uncompressed) zip, read through its central directory. */
function unzip(bytes: Uint8Array): Entry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = bytes.length - 22;
  expect(view.getUint32(end, true)).toBe(0x06054b50);
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const entries: Entry[] = [];
  for (let i = 0; i < count; i += 1) {
    expect(view.getUint32(at, true)).toBe(0x02014b50);
    expect(view.getUint16(at + 10, true)).toBe(0); // stored
    const crc = view.getUint32(at + 16, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extra = view.getUint16(at + 30, true);
    const comment = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    expect(view.getUint32(local, true)).toBe(0x04034b50);
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    entries.push({ name, data: bytes.subarray(start, start + size), crc });
    at += 46 + nameLength + extra + comment;
  }
  return entries;
}

describe('zip', () => {
  it('round-trips text and binary files with their names and checksums', async () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 255, 128]);
    const archive = await zip([
      { name: 'review/REVIEW.md', data: '# Client review: café\n' },
      { name: 'review/screenshots/01-home.png', data: new Blob([png]) },
    ]);
    const entries = unzip(new Uint8Array(await archive.arrayBuffer()));

    expect(entries.map((e) => e.name)).toEqual(['review/REVIEW.md', 'review/screenshots/01-home.png']);
    expect(new TextDecoder().decode(entries[0].data)).toBe('# Client review: café\n');
    expect([...entries[1].data]).toEqual([...png]);
    for (const entry of entries) expect(entry.crc).toBe(crc32(entry.data));
  });

  it('writes an empty archive when there is nothing to put in it', async () => {
    const archive = await zip([]);
    expect(unzip(new Uint8Array(await archive.arrayBuffer()))).toEqual([]);
  });
});
