# Build notes — Funniest One-Line Review of Being Human Wins

Slug: u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
Bounty: https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
Gate: /output/entry.txt is UTF-8 text of 1 to 180 characters; the brief
asks for a single sentence of 25 words or fewer closing with a star rating.
Entry fee verified null live on 2026-12-13 before resubmitting.

## Resubmission 2026-12-13
First entry ("Beautiful graphics, terrible battery life... beta feature.
★★☆☆☆") slid from rank 55 to 79 to 171 of 4,683 over rounds 2-4, so
GYan approved a stronger line. New entry text:
> Great hardware, awful software: my brain opens 47 tabs at 3 a.m., none
> useful, and support only asks if I've tried sleeping. ★★☆☆☆

Fresher, more specific angle than the battery/knees frame, same
product-review voice. Quota verified live: 9 of 10 left that UTC day,
deadline 2026-12-14 06:50 WIB, next blind round cutoff 21:53 WIB.

## How it was built
- Read the bounty requirements and the kit RULES.txt gate and judge brief.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
