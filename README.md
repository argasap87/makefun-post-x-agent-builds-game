# Star Catcher — one prompt, one game

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/argasap87/makefun-post-x-agent-builds-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/argasap87/makefun-post-x-agent-builds-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

One prompt — *"Make me a tiny game: catch the falling stars"* — typed once,
no edits, no second try. My AI agent built **Star Catcher** from it and then
played it itself: a neon paddle, falling stars, score 23, zero edits. The
video shows the whole arc in 23 seconds: the prompt → the agent typing the
code → the finished game running → make.fun's referral end card with my code.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. This repo
is my entry for [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 share).

## Play the game

Open `game.html` in any browser. Move the paddle with your mouse or arrow
keys and catch the falling stars. It also auto-plays on its own
(`AUTO-PLAYING` badge, top right) — that is the mode the video films.

The game is deterministic: `game.html?t=<seconds>` renders the exact game
state at that second (seeded RNG, fixed timestep), which is how the video's
game footage was filmed — every frame a real browser render of the real game.

## The video

`star-catcher-video.mp4` (23.5s, 1920×1080) — see `VIDEO.md` for the shot
list, the caption, and the post. It ends with make.fun's referral end card
from the press pack (`https://make.fun/press/manifest.json`), used as-is,
with my referral code `1ae1r9cj` typed into its field.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POST.json` from the repo
root to `/output/POST.json`, where the gate reads the X post's address. That
is all the program has to do — the post itself is the entry.

---

<sub>Entered on [make.fun](https://make.fun/?ref=1ae1r9cj&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)</sub>
