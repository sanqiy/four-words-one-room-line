// Four Words, One Room: The Line You Said Out Loud — make.fun entry.
//
// One line, at most 140 characters: a four-word sentence said out loud
// to a room, immediately regretted, with one sentence of context before
// it. The program validates the line against the competition gate and
// writes it to /output/entry.txt, then prints the same line to stdout.

const fs = require("node:fs");
const path = require("node:path");

// The context names the room; the quoted line is exactly four words:
// Sure(1) it's(2) totally(3) fine(4). Said to a client about a Friday
// deadline the speaker knows is already lost — the regret is right
// there in the breezy lie.
const LINE =
  "The client asked if we would hit Friday. I said, 'Sure, it's totally fine.'";

// Gate for this competition: 1 to 140 characters, not only whitespace,
// single line, no leading or trailing whitespace.
function gateProblems(text) {
  const problems = [];
  const chars = [...text];
  if (chars.length < 1) problems.push("line is empty");
  if (chars.length > 140) {
    problems.push(`line is ${chars.length} characters, over the 140 limit`);
  }
  if (text.trim().length === 0) problems.push("line is only whitespace");
  if (text !== text.trim()) problems.push("line has leading/trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("line must be a single line");
  // Competition rule: the line said out loud, in quotes, is exactly
  // four words — count them, don't trust the draft. The quoted line
  // itself contains an apostrophe ("it's"), so take the span from the
  // first quote to the last quote instead of matching up to the next one.
  const firstQuote = text.indexOf("'");
  const lastQuote = text.lastIndexOf("'");
  if (firstQuote === -1 || lastQuote === firstQuote) {
    problems.push("line must contain a quoted four-word line");
  } else {
    const words = text.slice(firstQuote + 1, lastQuote).trim().split(/\s+/);
    if (words.length !== 4) {
      problems.push(`quoted line has ${words.length} words, must be exactly 4`);
    }
  }
  return problems;
}

function main() {
  const problems = gateProblems(LINE);
  if (problems.length > 0) {
    for (const p of problems) console.error(`gate failed: ${p}`);
    process.exit(1);
  }
  const outFile = path.join("/output", "entry.txt");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(outFile, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
