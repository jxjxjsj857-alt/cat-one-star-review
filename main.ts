// One-Star Review, Written by the Cat
// make.fun competition: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Program/v1 entry: writes one short one-star review, in the voice of a house
// cat, of its owner's work-from-home setup, to /output/entry.txt.
//
// The review is a single fixed text, written by hand for this bounty. It is
// deterministic on purpose: the grader runs this program twice, and both runs
// must produce the same entry. The text is 113 characters / 24 words, inside
// the gate's 1-130 character limit.
//
// Why this text: it is unmistakably a cat's verdict on the home office
// (a stolen sunbeam, a desk, video calls, being ignored), it is built on one
// comic idea with a punchline that lands ("I live here. He just pays rent."),
// and every word earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He stole my sunbeam for a desk, then ignored me on video calls all day. I live here. He just pays rent.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate check, same as the sealed scorer: UTF-8 text of 1 to 130
  // characters, not only white space.
  const chars = [...REVIEW];
  if (chars.length < 1 || chars.length > 130) {
    throw new Error(`review is ${chars.length} characters, outside the 1-130 gate`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review is only white space");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  // No trailing newline: the file is exactly the review, nothing else.
  writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars.length} characters)`);
}

main();
