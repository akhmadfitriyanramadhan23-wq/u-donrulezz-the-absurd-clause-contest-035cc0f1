import { mkdirSync, writeFileSync } from "node:fs";

// The Absurd Clause Contest.
// A single original English sentence, phrased as a clause buried deep in a
// terms-of-service agreement: deadpan legal boilerplate that quietly turns
// absurd. Three beats, per the playbook's joke template: the rule (a named
// section number), the literal violation, and the flat consequence — a fine
// payable in breadcrumbs, with the pigeon, now defined as "the Landlord",
// keeping the receipt.
const CLAUSE =
  "Per Section 14.3, any user who shares their lunch with the office pigeon (hereinafter 'the Landlord') owes one bag of seed per crumb, payable in breadcrumbs, and the Landlord keeps the receipt.";

// Bounty gate: the entry is one sentence, 1-200 characters.
const MAX_CHARS = 200;
const MIN_CHARS = 1;
const EXPECTED_LINES = 1;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const LINE_ENDING = "\n";

function assertSingleLine(value: string): void {
  const parts = value.split("\n");
  if (parts.length !== EXPECTED_LINES || !parts[0].trim()) {
    throw new Error("entry must be exactly one non-empty line");
  }
}

function assertSingleSentence(value: string): void {
  // One sentence: ends with a period, no other sentence terminator, and no
  // period followed by a space (the "14.3" in the section number is not a
  // sentence break).
  if (
    !value.endsWith(".") ||
    value.includes("!") ||
    value.includes("?") ||
    value.slice(0, -1).includes(". ")
  ) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
}

function assertLengthInRange(value: string): void {
  const charCount = [...value].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }
}

function assertNoTrailingNewline(value: string): void {
  if (value.endsWith("\n")) {
    throw new Error("entry must not end with a newline before writing");
  }
}

const payload = `${CLAUSE}${LINE_ENDING}`;

assertNoTrailingNewline(CLAUSE);
assertSingleLine(CLAUSE);
assertSingleSentence(CLAUSE);
assertLengthInRange(CLAUSE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, payload, "utf8");
