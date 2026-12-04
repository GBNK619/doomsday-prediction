import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "The world ends on Friday, 13 June 2031, when every alarm clock on Earth rings at once and humanity hits snooze one final time.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const outDirEnv = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDirEnv) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const outDir = isAbsolute(outDirEnv)
  ? outDirEnv
  : resolve(scriptDir, outDirEnv);

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");

// Read-back validation: the file must contain exactly the line.
const back = readFileSync(outFile, "utf8");
if (back !== line) {
  console.error("Read-back validation failed: entry.txt does not match the line");
  process.exit(1);
}
console.log(`Wrote ${line.length} bytes to ${outFile}`);
