// The Monday Morning Commit Message — make.fun entry.
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: revert Friday's one-line fix, which spent the weekend quietly deleting the database one row at a time";

// The gate accepts 1-200 UTF-8 characters; fail loudly instead of
// submitting an entry the scorer would mark invalid.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
