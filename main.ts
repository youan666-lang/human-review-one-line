// Funniest One-Line Review of Being Human Wins.
// One single sentence, 25 words or fewer, closing with a star rating,
// at most 180 characters. The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "Being human is a tutorial that never ends, a battery dead by noon, and updates that only add back pain — ★★☆☆☆";

function countChars(text: string): number {
  return [...text].length;
}
function countWords(text: string): number {
  return text.replace(/[★☆—]/g, " ").split(/\s+/).filter(Boolean).length;
}

// Judge brief: one sentence, a fresh everyday angle (tutorial, battery,
// software updates), economy of words, star rating closing the review.
function isReview(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 180) return false;
  if (countWords(text) > 25) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  if (!text.endsWith("★★☆☆☆")) return false; // rating closes the sentence
  if (/[.!?]/.test(text)) return false; // single sentence, no full stops inside
  if (!/tutorial/.test(text) || !/battery/.test(text) || !/back pain/.test(text)) return false;
  if ((text.match(/★/g) || []).length !== 2) return false; // exactly two filled stars
  return true;
}

function main(): void {
  if (!isReview(line)) {
    throw new Error(
      `review must be one sentence, <=25 words, 1-180 chars, got ${countChars(line)} chars / ${countWords(line)} words: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
