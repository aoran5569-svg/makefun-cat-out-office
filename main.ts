// make.fun entry — "Cat's Out-of-Office"
// (competition u-geanvitor1-cat-s-out-of-office-aa7fccc5)
//
// Writes one short funny line — the out-of-office email auto-reply a cat
// sets up while its owner is away on vacation — to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Node standard library only;
// no network, randomness, or clock, so two runs produce byte-identical
// output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 117 characters, one line, no trailing newline.
const TEXT: string =
  "My owner is on vacation and left me the password, which was a mistake—your email has been read, judged, and slept on.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate, enforced before writing: UTF-8 text of 1 to 200 characters,
// not only whitespace. The brief also asks for one short line, so
// reject embedded newlines and stray edge whitespace too. Count
// Unicode code points, not UTF-16 code units, so the limit means
// characters even if the line gains an astral glyph.
// Reject control characters too: one clean printable line only.
if (/[\u0000-\u001f\u007f]/.test(TEXT)) throw new Error('entry text must not contain control characters');
const charCount: number = [...TEXT].length;
if (
  charCount < 1 ||
  charCount > 200 ||
  TEXT.trim().length === 0 ||
  TEXT !== TEXT.trim() ||
  /[\r\n]/.test(TEXT)
) {
  throw new Error(
    `entry text must be one trimmed line of 1-200 non-blank characters, got ${charCount}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT, "utf8");
chmodSync(outFile, 0o644);
