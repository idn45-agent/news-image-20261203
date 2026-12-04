// news-image-20261203 entry (Node 22, standard library only).
// The entry image is the entry.png beside this file (1024x1024 JPEG bytes):
// a drawn panel front page summing up Thursday 3 December 2026. This program
// copies those bytes to the output directory, unchanged, on every run.
//
// Outside the grader container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Local sanity note: the gate accepts a whole PNG/JPEG of at most 1 MiB and
// 1024x1024 pixels. This entry ships 1024x1024 JPEG bytes well under the cap;
// warn on stderr if the file beside this program ever grows past the byte cap.
const bytes = statSync(source).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, past the 1048576-byte gate cap`);
}
const head = readFileSync(source).subarray(0, 3);
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
if (!isJpeg && !isPng) {
  console.error('entry.png starts with neither JPEG nor PNG magic bytes');
}
