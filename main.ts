// The End Is Nigh: Funniest Doomsday Prediction — Node 22, standard library only.
//
// The program writes one doomsday prediction to /output/entry.txt:
// January 1, 2027 — the cloud was asked to back up the Earth for the
// new year, replied storage full, and deleted the humans first.
// No trailing newline: the gate counts characters 1-200 and the file
// holds exactly the prediction text.
//
// When run outside the grader's container, set MAKEFUN_OUTPUT_DIR to
// stand in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is fully deterministic: no network access, no randomness,
// and nothing read from the clock or the environment besides the
// optional output-directory override above.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate's limits for this competition.
const GATE = { minChars: 1, maxChars: 200 } as const;

// The entry, as three parts of one line. Keep these parts
// byte-for-byte identical; they join with single spaces.
const ENTRY_PARTS = [
  'January 1, 2027: I asked the cloud to back up the Earth for the new year,',
  'and it replied storage full —',
  'so it deleted the humans first.',
] as const;

// Assemble the entry text from its parts, with no trailing newline.
function buildEntry(): string {
  return ENTRY_PARTS.join(' ');
}

// The sealed scorer accepts 1-200 characters and rejects a
// whitespace-only entry, so check the text before writing anything.
// Count Unicode code points, not UTF-16 units. Returns the count.
function validateEntry(text: string): number {
  const count = [...text].length;
  if (text.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  if (count < GATE.minChars || count > GATE.maxChars) {
    throw new Error(
      `entry must be ${GATE.minChars}-${GATE.maxChars} characters, got ${count}`,
    );
  }
  return count;
}

// Resolve the output directory, defaulting to the grader's /output.
function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  return override !== undefined && override !== '' ? override : '/output';
}

// Write the entry text to entry.txt inside the output directory.
function writeEntry(text: string, outputDir: string): string {
  const entryPath = join(outputDir, 'entry.txt');
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(entryPath, text, 'utf8');
  return entryPath;
}

function main(): void {
  const text = buildEntry();
  const charCount = validateEntry(text);
  const entryPath = writeEntry(text, resolveOutputDir());
  console.log(`wrote ${entryPath} (${charCount} characters)`);
}

main();
