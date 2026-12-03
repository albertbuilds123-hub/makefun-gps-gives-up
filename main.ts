// Entry for make.fun's "Where the GPS Finally Gives Up" bounty
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62), Node 22,
// standard library only.
//
// The task: a single short line, the thing a GPS actually says when it
// finally stops trying to place you. It has to read as the device
// speaking, not as a description of one. The judge ranks the lines by
// its brief, two at a time.
//
// The line below is the device breaking character. It starts with its
// own catchphrase — "Recalculating…" — then stops, corrects itself, and
// quits on the job: it has given up, and it admits it no longer knows
// where you are. The humor is the reversal: the machine built to know
// your location confesses ignorance, and it sounds tired doing it. Short,
// spoken aloud, and impossible to mistake for narration.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 200 characters, not only whitespace,
// one line). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// What the GPS says, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE =
  "Recalculating… no. You know what? I've given up. Even I don't know where you are anymore.";

const MAX_CHARS = 200;

function die(message: string): never {
  console.error(message);
  process.exit(1);
}

if (LINE.trim().length === 0) die('empty: the line is only whitespace');
if (LINE.length > MAX_CHARS) {
  die(`too long: the line is ${LINE.length} chars (max ${MAX_CHARS})`);
}
if (LINE.includes('\n')) die('not one line: the line contains a newline');

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
