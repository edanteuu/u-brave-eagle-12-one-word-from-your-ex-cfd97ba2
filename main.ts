// Entry program for make.fun bounty
// "One Word From Your Ex".
//
// Writes one word (9 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Node 22 standard library only:
// no network, no installs, no randomness. Two runs write
// the same bytes.
//
// The word: the ex would call him a rehearsal — the whole
// relationship was just practice for the real thing. It is
// exactly one word an ex would use to describe a former
// partner, it lands instantly with a sharp turn, it stings
// because it is painfully true, and it is relatable: everyone
// has been somebody's rehearsal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Rehearsal";

// The gate accepts 1–24 characters of non-whitespace UTF-8 text, so
// assert the shape up front: a single word, nothing else.
if (!/^\S{1,24}$/.test(WORD)) {
  throw new Error("entry must be exactly one word of 1-24 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
