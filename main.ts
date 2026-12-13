// Entry for make.fun's boost-x-daily-20261213-2000 bounty.
// The entry itself is the four quote posts listed in POSTS.json, each quoting a
// different @makefunai pool post and liked from the same account. This program
// only copies POSTS.json to the output directory, deterministically, twice-safe.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`POSTS.json copied to ${target}`);
