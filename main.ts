import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Goals: 47 set in January. Completed: 3. Renamed 'stretch goals': 44. Rating: Exceeds Expectations at renaming things.";

// Gate guard: one line, 1-140 chars, not only whitespace.
if (TEXT.length < 1 || TEXT.length > 140) {
  throw new Error(`gate: text must be 1-140 chars, got ${TEXT.length}`);
}
if (TEXT.trim().length === 0 || TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("gate: text must be a single non-empty line");
}
if (/[\u0000-\u001f\u007f]/.test(TEXT)) {
  throw new Error("gate: text must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`saved ${TEXT.length} characters to entry.txt`);
