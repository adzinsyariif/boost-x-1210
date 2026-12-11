# Boost-X 1210

[![make.fun](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/adzinsyariif/boost-x-1210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/adzinsyariif/boost-x-1210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000)

Entry for make.fun's **Boost make.fun's newest posts on X** bounty
(`boost-x-daily-20261210-2000`, $100, top 50 paid).

Four quote posts from [@adzinsyariif](https://x.com/adzinsyariif), each quoting a
different new post from [@makefunai](https://x.com/makefunai), each carrying the
tag and the entry's play code, with a like on each answered make.fun post from
the same account. The addresses are listed in `POSTS.json`.

The four posts answer, in order: the farming-game bounty post, the
Shelf-Made Tycoon post, the Cloud Media Shrinker post, and the Solo post —
each one quoted with its own words, the @makefunai tag, and the round's play
code. Each of those make.fun posts was liked from @adzinsyariif before this
entry was submitted, and the quotes stay public until the results are out.

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from
the directory the script sits in and writes a clean copy of the post list to
the output directory. The house reads each post's reposts, quotes and likes
from X itself; the score is 2 points per repost and per quote, 1 per like,
summed over the four posts, with views breaking an exact tie.

Local run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
