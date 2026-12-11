// Restart Required to Update: The Honest One-Line Popup
// One line, at most 199 characters, written to /output/entry.txt.
//
// Candidate pool (20+ drafted, judged on wit, painful realism, timing,
// vivid specificity; punchline last, economy as tie-break):
//  - "Your update is ready and your work isn't saved. One of these
//    problems is about to solve the other."
//  - "You've postponed this restart 6 times. Congratulations: it now
//    happens during your deadline, with witnesses."
//  - "Restart now or in 1 hour. There is no third option. There never
//    was. 'Remind me later' was decoration."
//  - "Your PC will reopen everything except the one tab you needed,
//    which it will describe as 'restored.'"
// Winner below: the 40 unsaved tabs from the brief, the mid-work
// interruption, and the emptiest changelog in software as the sting.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to install updates, mid-presentation: we're closing " +
  "your 40 unsaved tabs for a changelog that reads, in full, " +
  "'bug fixes and improvements.'";

if ([...line].length > 199) {
  throw new Error(`line too long: ${[...line].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
