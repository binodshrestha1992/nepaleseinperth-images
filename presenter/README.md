# Presenter reels (Binod approved 29 Dec 2026: "start to make reels like this", card shown immediately; deck style from v3, his feedback the same day)
Setup: `pip install piper-tts numpy`; Node + Playwright Chromium. voice.py downloads the voice by itself.
Make:  `python3 presenter_reel.py reels/DATE-name.mp4 reels/DATE-name.json` (about 1.5 min for a 30 s reel)
Check: add `--stills 0,1,5,12` to write those frames to OUT.mp4_stills/ without rendering the video.
Working example: reels/sample-presenter-v3.json (style sample; its story was already posted, don't publish it).

## Deck style (USE THIS): one topic, 2-4 cards, one presenter
Binod: no card flip, news readable from the first frame, don't speak everything, points come slowly one by one,
next cards pulled in from left/right, dust off hands at the end, then ask for a follow.
- `presenter`: man or woman (alternate between reels). `mood` for the reel, or per card: good (green), warn (red, dusk), proud (blue/red).
- `cards[]`: `tag` up to ~14 letters; `title` up to ~36 letters (with `big`, such as "12%", up to ~26); `points`: 2, at most 3, each up to ~45 letters (wraps to 2 lines); `cross`: true for don'ts; `source` always ("General information only", "Not migration advice" on visa topics).
- `say`: SHORT. Card `say` = a hook or question of 3-7 words; point `say` = 2-7 words that point to the text, not the full text. Details stay on the card. Write numbers as words, "my guv" for myGov.
- `face` per card: neutral, happy, worried, stern, excited. Worried/stern for scams, crime, deaths, rule tightening. Never happy/excited or mood proud on sad news. The ending is always cheerful, so for deaths or disasters use anim_reel.py instead.
- `outro`: `dust_say` ("Done!"), `say`, `title`, `joke` (small line under the banner). Never say "tag a friend" or "like/share if" (Meta counts it as engagement bait). Don't ask viewers for gifts or money; the joke says no gift is needed.
- Aim for 25-35 s. No spoken captions on screen: the card is the text.
- The Facebook/TikTok caption still needs the AI-voice line, and the MARA line on visa topics. Drawings, music and sounds are original; font Baloo 2 is OFL.
- Always look at stills of every card (after its last point) before scheduling: the pointing arm must not cover text.

The older `scenes` style (sample-presenter-v2.json) still works but Binod asked to move on from it.
