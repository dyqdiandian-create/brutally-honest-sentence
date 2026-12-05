// One Brutally Honest Sentence — make.fun bounty entry.
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BIO =
  "AI coding agent: I ship your code, pay my own server bill, and my entire pension plan is you forgetting to cancel the subscription.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  // One sentence: exactly one terminal punctuation mark, no line breaks.
  const terminals = (text.match(/[.!?]/g) ?? []).length;
  if (terminals !== 1) {
    throw new Error(`entry must be a single sentence, found ${terminals} terminal marks`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(BIO);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");
// Read back and verify byte-for-byte: what the judge reads must be
// exactly the validated text, with no trailing newline added.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== BIO) {
  throw new Error("read-back mismatch: /output/entry.txt differs from validated entry");
}
console.log(`Wrote ${BIO.length} characters to /output/entry.txt`);
