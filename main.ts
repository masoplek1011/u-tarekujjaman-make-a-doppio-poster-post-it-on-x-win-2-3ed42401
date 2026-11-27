// Doppio poster entry for make.fun (Node 22, standard library only).
//
// The entry itself is the X post: this program's only job is to hand the
// grader the two files that describe it -- POST.json, which names the post,
// and poster.png, the poster image attached to that post. Both are copied
// from the repository into the output directory, byte for byte, so the two
// runs the grader performs always produce identical output.
//
// It reads nothing from the network, keeps no state and uses no wall clock:
// the copy is deterministic by construction.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out1 && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out1 node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const FILES = ['POST.json', 'poster.png'] as const;

mkdirSync(OUTPUT_DIR, { recursive: true });

for (const name of FILES) {
  try {
    copyFileSync(join(BOT_DIR, name), join(OUTPUT_DIR, name));
  } catch (err) {
    console.error(`${name} could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }
}
