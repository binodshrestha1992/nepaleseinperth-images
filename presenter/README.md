# Presenter reels (Binod approved 29 Dec 2026: "start to make reels like this", card shown immediately)
Setup: `pip install piper-tts numpy`; Node + Playwright Chromium. voice.py downloads the voice by itself.
Make:  `python3 presenter_reel.py reels/DATE-name.mp4 reels/DATE-name.json` (about 1.5 min for a 34 s reel)
Check: add `--stills 0,1,5,12` to write those frames to OUT.mp4_stills/ without rendering the video.
Working example: reels/sample-presenter-v2.json (style sample; its three stories were already posted, don't publish it).

- `scenes`: 2-4 cards. `cast` ["man"], ["woman"] or ["man","woman"]; `holder` takes the card out. For two people use holder "woman".
- `mood`: good (green, sunny), warn (red, dusk), proud (blue/red, confetti).
- `faces`: [first, with card] from neutral, happy, worried, stern, excited. Match the story: happy = good news, worried/stern = scams, crime, deaths, rule tightening, neutral = plain information. Never happy/excited or mood proud on sad news.
- Leave out `walk`, so the card shows at once. Start the first `say` with a short hook question or "Stop!".
- `say` = spoken words (numbers written as words); `cap` = the same words as on-screen captions (digits OK).
- `card`: tag up to ~16 letters; `title` up to ~45 letters (with `big`, such as "12%", up to ~28); exactly 2 `points` of up to ~32 letters (`cross`: true for don'ts); `source` always. Put "General information only" there, and "not migration advice" on visa topics.
- `outro` with "cap":"" ends on the namaste + follow screen.
- Caption still needs the AI-voice line, and the MARA line on visa topics. All drawings, music and sounds are original; font Baloo 2 is OFL.
- Always look at stills of every scene before scheduling.
