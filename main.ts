// What Your Phone Battery Really Thinks of You Wins
// A battery at 3% delivers its verdict in a single sentence: it kept
// just enough charge for the one notification that mattered least.
// Deterministic, dependency-free, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERDICT =
  "At 3%, I have just enough left to confirm your ex viewed your story, but not enough to get you home.";

// Two limits apply: the sealed gate wants 1-200 characters of text that
// is not only whitespace, and the judge brief wants at most 25 words in
// one sentence. Enforce both here, before writing.
const MAX_CHARS = 200;
const MAX_WORDS = 25;

const chars = [...VERDICT].length;
const words = VERDICT.split(/\s+/).filter(Boolean).length;

if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`verdict must be 1-${MAX_CHARS} characters, got ${chars}`);
}
if (words > MAX_WORDS) {
  throw new Error(`verdict must be at most ${MAX_WORDS} words, got ${words}`);
}
if (VERDICT.trim().length === 0) {
  throw new Error("verdict must not be blank");
}
if (/[\r\n\t]/.test(VERDICT) || VERDICT !== VERDICT.trim()) {
  throw new Error("verdict must be one clean line with no surrounding space");
}
if (!VERDICT.includes("3%")) {
  throw new Error("the battery must speak from its last 3%");
}

// Grader output is /output/entry.txt; MAKEFUN_OUTPUT_DIR overrides it
// for a safe local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), VERDICT, "utf8");
console.log(VERDICT);
console.log(`(${chars}/${MAX_CHARS} characters, ${words}/${MAX_WORDS} words)`);
