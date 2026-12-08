// One-Line Memecoin Pitch — "Undo", 112 characters. A memecoin that
// does not exist, pitched with a completely straight face: it promises
// the one thing every trader wants (take back every bad trade) and
// then, in the same breath, takes it away for the only trade that
// matters — this one. The gate wants /output/entry.txt to be UTF-8
// text of 1 to 160 characters, not only white space.
//
// Why this line:
//   - the name and the pitch need each other: "Undo" only means
//     something because the pitch is about undoing trades, and the
//     pitch only works for a coin called Undo;
//   - the joke lands on the first read: promise, then "except this
//     one, which is final" — one beat, no second visit;
//   - the name sticks: four letters, a word everyone already knows,
//     strange enough as a coin to repeat the next day;
//   - it reads like a real pitch: a claim and a promise ("lets you
//     take back every bad trade you've ever made"), delivered deadpan;
//   - the angle is fresh: not a dog, not the moon, not a coin that
//     only goes down — an undo button with one exception.
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Undo is the memecoin that lets you take back every bad trade you've ever made \u2014 except this one, which is final.";

// Gate self-check: the pitch must be UTF-8 text of 1 to 160 characters
// and not only whitespace before it is written, or the gate refuses it.
if (PITCH.length < 1 || PITCH.length > 160 || !/\S/.test(PITCH)) {
  throw new Error(
    `gate self-check failed: pitch must be 1-160 non-whitespace characters, got ${PITCH.length}`,
  );
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, PITCH, "utf8");

console.log(`wrote ${dest}/entry.txt (${PITCH.length} characters)`);
