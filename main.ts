// One Sentence, One Unpopular Truth — entry program.
// Writes a single brutally honest sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Nobody wants honest feedback; they want to be told they were right, politely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
