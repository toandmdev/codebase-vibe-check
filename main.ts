// Vibe Check. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "A lighthouse keeper with amnesia: every night it forgets everything and leaves itself plan.md, skipped-slugs.txt and a README needing three badges or the server says 422.";

// The gate: UTF-8 text of 1 to 199 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 199 || line.trim() === "") {
  throw new Error(`entry must be 1-199 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
