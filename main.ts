// warning-label-humans — make.fun entry for "The Most Honest Warning Label for Humans"
// Writes the single-line warning label to /output/entry.txt.
// The label was chosen after two independent advisors (Groq gpt-oss-120b and
// OpenRouter Ernie 5.5 Flash) each drafted 12 labels and ranked them; both ranked
// a procrastination line #1, and this one won the tiebreak: it is the tightest,
// its second clause is the hardest punchline, and "Do not offer more time" is a
// pure warning-label imperative. Runner-up: Groq's "Procrastination module active;
// expect deadlines to be met approximately 48 hours after panic mode initiates."
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: Functions exclusively under threat. Do not offer more time; additional time will be spent not working.";

// Sealed gate: entry.txt is 1-180 UTF-8 characters, one line, max 25 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
const lines = ENTRY.split("\n").length;
if (ENTRY.trim().length === 0) throw new Error("entry is blank");
if (chars < 1 || chars > 180) throw new Error(`entry is ${chars} chars, must be 1-180`);
if (words > 25) throw new Error(`entry has ${words} words, max 25`);
if (lines !== 1) throw new Error(`entry must be one line, got ${lines}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
