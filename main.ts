// Funniest One-Line Review of Being Human Wins
// Entry for make.fun bounty u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.
// One sentence, 25 words or fewer, closing with a star rating,
// written to /output/entry.txt with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

// Resubmitted 2026-12-13 after the first line slid from rank 55 to 171:
// swapped the generic battery/knees frame for a fresher, more specific
// angle — the 3 a.m. brain-tab pileup and useless customer support.
const LINE =
  "Great hardware, awful software: my brain opens 47 tabs at 3 a.m., none useful, and support only asks if I've tried sleeping. ★★☆☆☆";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
