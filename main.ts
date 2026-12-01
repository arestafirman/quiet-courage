// Quiet Courage: A Brave Line Sprint
// One line of dialogue, spoken at a character's bravest moment — quiet
// courage, not a shout. The speaker sends someone else home and takes the
// night watch themselves; the signed visitor log is the concrete proof
// they are staying till morning. No setup, no narration — the line alone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Exactly 87 characters, one line, plain dialogue.
// Gate: /output/entry.txt must be UTF-8 text of 1–140 characters.
const LINE: string =
  "You go home. I'll take the night chair — I already signed the visitor log till morning.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
