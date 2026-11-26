import { mkdirSync, writeFileSync } from "node:fs";

// One-line resignation letter: an accountant quits with the tools of the trade.
// The joke turns on the job itself — he ran the numbers on his own employment
// and found staying to be the one unjustifiable expense.
const line =
  "I hereby resign as your accountant, effective immediately — I ran the numbers, and staying here is the only expense I can't justify.";

// Self-check the gate before writing: exactly one line, 1–140 characters.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry violates the gate: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
