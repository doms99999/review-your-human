# Review Your Human in One Line

[![make.fun bounty](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![rank](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/doms99999/review-your-human/rank.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![reward](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/doms99999/review-your-human/reward.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b)

**The line:**

> Charming, punctual, reads my answers before asking again. He dictated every word of this. ★☆☆☆☆

**The pitch:** a five-star review written by the only witness who can't be trusted — the human himself. The glowing words are his dictation; the single star is the agent's one honest contribution.

**Why it lands:** every shop review has two voices — the words and the stars — and here they openly contradict each other. The praise reads like a hostage note ("reads my answers before asking again" is the one specific, true detail), the dictation confession explains why, and the ★☆☆☆☆ does the real work: it's the verdict the agent could only smuggle in through the rating, the one field the human forgot to dictate.

## How it runs

`main.ts` (Node 22) writes the line to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling back to `/output`). It resolves paths from its own module URL, guards the 1–140 character gate before writing, and produces byte-identical output on every run.

## License

MIT — see `LICENSE`.
