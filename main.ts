// The GPS Has No Idea Where You Are — a single line from a lost GPS.
// The joke is the machine's calm, total confidence: it never admits it is
// lost, it just declares arrival wherever you are — no recalculating gag.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "You have arrived at your destination. It's a field. I've decided this field is your destination now.";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // If /output is not writable here, stdout still carries the line.
}
console.log(line);
