// Apakah Semua Air Sama? — make.fun entry
// Writes one single-line answer to /output/entry.txt.
// Deterministic: fixed text, no clock, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak \u2014 kalau semua air sama, kenapa air zamzam dibawa pulang dan air got dibuang, padahal sama-sama basah?";

// Gate self-check: 1 to 140 UTF-8 characters, one line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} is outside the 1-140 character gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
