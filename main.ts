// Restart Required to Update — round 2 one-liner entry.
// The brief: a single line, max 199 characters, in /output/entry.txt.
// Round 1 used a 156-char line and landed at rank 1,398/3,590 —
// serviceable, but long, and its angle blended into the crowd.
// This round 2 line is far shorter at 95 characters. Brevity helps
// on any length tie-break, and the structure saves the punchline
// for the very end: updates nobody asked for, problems nobody had.
// Smaller text also reads cleaner as a popup — no wrapping needed.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restarting in 10 minutes to install updates you never asked for, " +
  "fixing problems you never had.";

if ([...line].length > 199) {
  throw new Error(`line too long: ${[...line].length} chars (max 199)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
