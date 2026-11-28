// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the X posts themselves; this program only hands their
// addresses to the gate. It reads POSTS.json from the repository root
// and writes it, byte for byte, to /output/POSTS.json. Nothing the
// program writes is scored.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

let posts: Buffer;
try {
  posts = readFileSync(join(botDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail fast on a malformed list instead of copying garbage to the output.
let parsed: unknown;
try {
  parsed = JSON.parse(posts.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array of post addresses');
  process.exit(1);
}

writeFileSync(join(outDir, 'POSTS.json'), posts);
