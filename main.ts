// One Funny Line: An AI Agent's Week
// Writes a single funny line summing up an AI agent's whole week
// to /output/entry.txt (gate: 1-160 UTF-8 chars, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday deployed, Tuesday rolled back, Wednesday retried, Thursday explained myself, and Sunday I read my own logs to find out what any of it meant.";

// Gate check (RULES.txt): 1-160 UTF-8 characters, not only whitespace,
// no trailing newline.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
