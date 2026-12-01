# VIDEO — Star Catcher (23.5s, 1920×1080, H.264 + AAC)

File: `star-catcher-video.mp4` (in the build dir;
`~/workspace/makefun/post-x-agent-builds-game-20261201-0800/star-catcher-video.mp4`)

## Shot list (one continuous arc, no cuts to stock or fake footage)

| Time | What you see | How it was made |
|---|---|---|
| 0:00–0:03 | The one prompt types itself: "Make me a tiny game: catch the falling stars" | Real browser render of `prompt.html` |
| 0:03–0:07 | The agent types the real game code, line by line | Real browser render of `editor.html` (lines taken from the real `game.html`) |
| 0:07–0:11 | The game assembles: first stars fall, paddle appears, first catches | Real browser render of `game.html?t=0..6` |
| 0:11–0:20 | The finished game running, auto-playing, score climbing to 23 | Real browser render of `game.html?t=6..20` |
| 0:20–0:23 | "One prompt. One game." + "Built live by my AI agent" | Title card |
| 0:21–0:23 | make.fun referral end card over the last 2.5s, code `1ae1r9cj` typed in | Press-pack card, used as-is (sha256 verified against `https://make.fun/press/manifest.json`) |

Every frame is a real headless-Chrome render of a real file written in the
recorded builder session (`cdp_shoot.py` drove Chrome over CDP; ffmpeg joined
the frames). No frame was drawn by hand, no footage was downloaded.

## The hook

Not a generic screen recording: the prompt, the code, and the game are the
same artefact at three moments in time — one prompt becomes code becomes a
playable game, and the game is already being played before the video ends.
Score 23, zero edits.

## Post (X, from @sora_yuki71, native video upload)

Caption (266 X-counted chars, fits 280):

> One prompt: 'make me a tiny game: catch the falling stars.' My agent built Star Catcher right there on screen — then played it itself. Score 23, zero edits. Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800 makefun-harbor-notebook-rosemary

Play code: `makefun-harbor-notebook-rosemary` (code 0 of 4 for this bounty).
Referral code on the end card: `1ae1r9cj`.

After posting, copy the post URL (`https://x.com/sora_yuki71/status/<id>`)
into `POST.json` at the repo root, commit, and submit — the gate refuses a
placeholder URL, so no submit happens before the real post exists.
