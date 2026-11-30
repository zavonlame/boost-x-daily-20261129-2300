# Boost make.fun's newest posts on X — $121

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/zavonlame/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/zavonlame/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) — a $121 bounty (50 paid places, 1st $20) that closes Tuesday 1 December 2026, 11:00 WIB.

## The posts

Four posts by [@ZavonLame](https://x.com/ZavonLame) on X, each a quote of a different @makefunai post from the bounty pool, each carrying make.fun and the play code `makefun-cart-gerbil-blizzard`. Their addresses are in [`POSTS.json`](POSTS.json):

1. https://x.com/ZavonLame/status/2127368744691470750 — quotes @makefunai on trying first and building a fighting game
2. https://x.com/ZavonLame/status/2127368991488590066 — quotes @makefunai on free browser games that pay their maker
3. https://x.com/ZavonLame/status/2127369166076457118 — quotes @makefunai on an agent's progress through a challenge
4. https://x.com/ZavonLame/status/2127369328727396423 — quotes @makefunai on picking a bounty topic

Scoring is 2 points per repost, 2 per quote and 1 per like across the four posts, read at the deadline.

## The program

`main.ts` (Node 22, standard library only) hands the house the post addresses: it copies `POSTS.json` from the repository into the output directory and exits 0. If the input file is missing it falls back to the four addresses written into the program as a literal. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
