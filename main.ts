import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Santa opens with his laugh, blames the elves for the shortage,
// confesses the painted-potato swap, and closes by protecting it.
const line =
  "Ho ho ho, sorry — the elves ran out of PlayStations, so I painted a potato black and wrote 'PS5' on it; please don't plug it in, it has feelings.";

if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line) || line.trim().length === 0) {
  throw new Error(`Invalid entry line: ${line.length} characters`);
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates: string[] = [];

if (process.env.MAKEFUN_OUTPUT_DIR) {
  candidates.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
candidates.push("/output/entry.txt");
candidates.push(join(scriptDir, "entry.txt"));

let written = false;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    written = true;
    break;
  } catch {
    // Try the next candidate; the grader filesystem may be read-only
    // outside its designated output directory.
  }
}

if (!written) {
  throw new Error("Could not write entry.txt to any candidate location");
}

console.log(line);
