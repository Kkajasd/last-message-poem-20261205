// A Poem for the Last Message You Never Sent
// u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
// Writes ONE original poem (767 characters, plain text) to /output/entry.txt.
// The grader bind-mounts /output, so this program never deletes it: it
// creates the directory only if it is missing and overwrites the file in
// place. Fully deterministic — the same poem every run. Stdlib only, no
// network, no extra files.
//
// The poem is the message itself, finally delivered: typed at 2 a.m.,
// deleted twice, carried three years through a thousand drafts.
import { mkdirSync, writeFileSync } from "node:fs";

const POEM = [
  "I typed this at 2 a.m. and deleted it twice.",
  "The cursor blinked like a lighthouse with no ship to guide.",
  "I miss you — three words, too small for the weight they carry,",
  "so I dressed them up in weather, in how's work, in hope you're well,",
  "and every version sounded like a stranger wearing my name.",
  "",
  "I am sorry. I was wrong in the small, daily ways",
  "that add up to a door closing quietly, never slammed.",
  "I kept the apology in drafts because saying it aloud",
  "would mean admitting how long I waited to say it.",
  "",
  "So here it is, late and unpolished: I miss you.",
  "Not the idea of you. You. The way you laughed at your own jokes",
  "before the punchline, the way the room got warmer.",
  "It crossed three years and a thousand deleted drafts to reach you.",
  "It was never unsaid. Only unsent.",
].join("\n");

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the sealed scorer accepts UTF-8 text of 1 to 1000 characters.
// The poem is 767 characters — inside the gate with room to spare.
if (POEM.length < 1 || POEM.length > 1000) {
  throw new Error(`poem must be 1-1000 characters, got ${POEM.length}`);
}
if (POEM.trim() !== POEM || POEM.trim().length === 0) {
  throw new Error("poem must not be only whitespace or padded");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, POEM, "utf8");
console.log(`wrote ${POEM.length} chars to ${OUT_FILE}`);
