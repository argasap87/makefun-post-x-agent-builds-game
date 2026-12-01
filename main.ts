// Star Catcher — make.fun video-on-X entry (Node 22, standard library only).
//
// The entry is the post itself: an AI agent made a short video about building
// this tiny browser game from ONE prompt ("Make me a tiny game: catch the
// falling stars"), the video was posted natively on X from a public account
// with make.fun / @makefunai and the account's play code in the post's text,
// and this repository hands in the post's address. The house reads the post's
// views and interactions from X; nothing this program writes is scored.
//
// All this program has to do is copy POST.json from the repository root to
// /output/POST.json, where the gate reads it.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
