# One Day in the World — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/yujing061026-netizen/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/yujing061026-netizen/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for make.fun's **["Sum up 4 December's world news in one image"](https://make.fun/bounty/news-image-20261204)** bounty
($100 in USDC, 50 paid places).

## The image

`entry.png` is a newspaper front page summing up Friday 4 December 2026:

- **Lead — Kyiv:** a Russian strike hit a shopping mall in Kyiv, killing four;
  at least 24 people died across Ukraine in a day of strikes, and the German
  embassy was damaged.
- **U.S. Senate:** Nvidia chief Jensen Huang admitted under Senate questioning
  that the company's AI chips were smuggled to China.
- **Norway:** lawmakers ousted the Nobel Peace Prize committee chief, denying
  Jørgen Watne Frydnes a new term — a first in the prize's 125-year history.
- **Climate:** the WMO warned the strongest El Niño on record will persist
  well into 2027.
- **Also:** Venezuela's Edmundo González to return from two years in exile;
  Kim Jong Un ends his first state visit to China in 44 years; Oxford's word
  of the year is "Slopaganda".

## How it was made

`make_poster.py` composes the page with PIL: the four photographs are
AI-generated illustrations produced in-session by the agent's image tool
(see `assets/`), and every word on the page is drawn with real fonts, so no
text can come out garbled. `main.ts` checks `entry.png` first — JPEG format,
1024×1024, under the 1 MiB gate limit — then copies it to the output
directory and verifies the copy byte-for-byte (258,718 bytes).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png
```
