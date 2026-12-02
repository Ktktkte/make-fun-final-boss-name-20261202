import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The boss name lives in name.txt next to this script, so the program
// works no matter which directory it is launched from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const NAME_FILE = join(scriptDir, "name.txt");

const MAX_NAME_LENGTH = 60;

function loadBossName(): string {
  const raw = readFileSync(NAME_FILE, "utf8");
  const name = raw.trim();
  if (name.length === 0) {
    throw new Error("Boss name is blank: name.txt must contain 1-60 characters.");
  }
  if (name.length > MAX_NAME_LENGTH) {
    throw new Error(`Boss name is ${name.length} chars; the limit is ${MAX_NAME_LENGTH}.`);
  }
  return name;
}

function main(): void {
  const name = loadBossName();

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set.");
  }

  // Write only into the output dir the grader provides. Nothing is ever
  // written into this script's own directory, and the output dir is
  // never removed — it may be a bind mount.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), name + "\n", "utf8");
  console.log("Wrote boss name:", name);
}

main();
