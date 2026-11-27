// The Funniest Sick-Day Excuse — make.fun entry
// One line, under 200 characters, that someone could send to call in sick:
// the funniest excuse they can land in one breath, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I woke up with a crick in my neck from sleeping wrong, and my neck has now unionised.";

// Judge's brief, in order: half believable and funny; fresh idea (no fever,
// dog or dead grandmother); twist lands near the end on one read; sounds
// like a real person typing; wastes no words. A neck crick is a classic
// real excuse, and "unionised" is the fresh twist — it lands on the last word.

// Gate: the scorer accepts UTF-8 text of 1 to 200 characters, not only whitespace.
const chars = [...excuse].length;
if (chars < 1 || chars > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${chars}`);
}
if (excuse.trim().length === 0 || excuse.includes("\n")) {
  throw new Error("excuse must be a single non-blank line");
}
// No wasted words: reject leading/trailing whitespace and double spaces.
if (excuse !== excuse.trim() || excuse.includes("  ")) {
  throw new Error("excuse must be tight: no leading/trailing whitespace or double spaces");
}

// The grading sandbox mounts the repo read-only, so never write under it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
console.log(`wrote ${chars}-character entry to ${outPath}`);
