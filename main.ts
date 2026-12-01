import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Charming, punctual, reads my answers before asking again. He dictated every word of this. ★☆☆☆☆";

// Gate: entry.txt must be 1–140 UTF-8 characters. Fail loudly rather than
// ship an entry the grader would reject.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry line is ${charCount} chars, outside the 1–140 gate`);
}

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch (err) {
  throw new Error(`cannot create output dir ${outDir} (repo ${repoDir}): ${err}`);
}
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
