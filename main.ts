// The Microwave's Best Excuse — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A legal defence in one breath: the list of everything the microwave DID
// do, then the pivot that hands the blame to physics itself.
const DEFENCE = [
  'In my defense, I spun him, I beeped three times, ',
  'I even did the little light show — ',
  "if your burrito is still frozen in the middle, that's between you and physics.",
];

function excuse(): string {
  return DEFENCE.join('');
}

function serve(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = excuse();
serve(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
