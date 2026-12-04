// news-image-20261204 entrypoint: copy the finished poster (entry.png, a JPEG)
// to the output directory, after checking it fits the gate's limits.
// Node 22, standard library only.
//
// Local check:
//   mkdir -p /tmp/ni-out && MAKEFUN_OUTPUT_DIR=/tmp/ni-out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576; // 1 MiB
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error(`missing: ${source}`);
  process.exit(1);
}

const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  console.error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
  process.exit(1);
}

const size = jpegDimensions(bytes);
if (size === null) {
  console.error('entry.png is not a JPEG I can read (expected SOI + a frame header)');
  process.exit(1);
}
if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
  console.error(`entry.png is ${size.width}x${size.height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const copied = statSync(target).size;
if (copied !== bytes.length) {
  console.error(`copy mismatch: wrote ${copied} bytes of ${bytes.length}`);
  process.exit(1);
}
console.log(`copied entry.png (${bytes.length} bytes, ${size.width}x${size.height}) to ${target}`);

// A JPEG's pixel size: walk its markers until the first frame header (SOFn).
// Returns null when the bytes are not a JPEG or no frame header appears
// before the scan data starts.
function jpegDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let pos = 2;
  while (pos + 1 < buf.length) {
    if (buf[pos] !== 0xff) return null;
    const marker = buf[pos + 1];
    if (marker === 0xd9 || marker === 0xda) return null; // end / scan data
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }
    if (pos + 4 > buf.length) return null;
    const len = buf.readUInt16BE(pos + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      if (pos + 9 > buf.length) return null;
      return { width: buf.readUInt16BE(pos + 7), height: buf.readUInt16BE(pos + 5) };
    }
    pos += 2 + len;
  }
  return null;
}
