import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "My boss said we're a family, so I asked for a raise and got grounded.";

// Gate: UTF-8, 1-200 characters, not whitespace-only.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to ${path.join(outDir, "entry.txt")}`);
