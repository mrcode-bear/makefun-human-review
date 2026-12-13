// Funniest One-Line Review of Being Human Wins
// Entry for make.fun bounty u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.
// One sentence, 25 words or fewer, closing with a star rating,
// written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised after drafting: the product-review frame (graphics, battery,
// beta knees) lands faster than the loading-screen angle it replaced.
const LINE =
  "Beautiful graphics, terrible battery life: mine dies at 9 p.m., leaks when sad, and both knees arrived as a beta feature. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
