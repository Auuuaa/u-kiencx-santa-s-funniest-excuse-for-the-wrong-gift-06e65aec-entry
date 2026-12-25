// Santa's excuse, assembled beat by beat like a confession
// that keeps getting worse the longer he talks.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Beat = { text: string; joiner: string };

const confession: Beat[] = [
  { text: "Ho ho ho, sorry", joiner: " — " },
  { text: "the elves ran out of PlayStations", joiner: ", so " },
  { text: "I painted a potato black", joiner: " and " },
  { text: "wrote 'PS5' on it", joiner: "; " },
  { text: "please don't plug it in", joiner: ", " },
  { text: "it has feelings.", joiner: "" },
];

function render(beats: Beat[]): string {
  let out = "";
  for (const beat of beats) out += beat.text + beat.joiner;
  return out;
}

function deliver(message: string): void {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? scriptDir;
  try {
    mkdirSync(targetDir, { recursive: true });
    writeFileSync(join(targetDir, "output.txt"), message + "\n", "utf8");
  } catch {
    // A read-only folder must not silence Santa; stdout still speaks.
  }
  console.log(message);
}

deliver(render(confession));
