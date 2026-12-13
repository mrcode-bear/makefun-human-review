# Build notes — Funniest One-Line Review of Being Human Wins

Slug: u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
Bounty: https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b
Gate: /output/entry.txt is UTF-8 text of 1 to 180 characters; the brief
asks for a single sentence of 25 words or fewer closing with a star rating.
Entry fee verified null in the requirements before building.

Entry text:
> Beautiful graphics, terrible battery life: mine dies at 9 p.m., leaks when sad, and both knees arrived as a beta feature. ★★☆☆☆

## How it was built
- Read the bounty requirements and the kit RULES.txt gate and judge brief.
- First draft used a loading-screen angle; revised main.ts to a tighter
  product-review frame: graphics, battery, leaking, beta knees, two stars.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text,
  with no trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz), .makefun/owner.json (linked wallet, public
  address only), test.sh, BUILD-NOTES.md.
