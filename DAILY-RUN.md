# NepaleseInPerth daily run (how it works)

Page: "Nepalese in Perth" Facebook page, Buffer channel 6b13d3728541f09ecb53456f (org 6b13d2fc492195cd12319313, timezone Australia/Perth).
Buffer free plan: max 10 scheduled posts at once, so each day is scheduled in two rounds.

## Evening run (~6:45 PM Perth) — prepares TOMORROW
1. Research fresh news (web search): Nepal news, Australian visa/immigration, working in Australia, Nepali diaspora worldwide. Avoid repeating stories from earlier batches.
2. Write 15 news posts (English) + 1 horoscope. HOROSCOPE (person's request 6 Dec): all 12 rashi written in NEPALI (Devanagari) ON THE IMAGE, not in the caption. Save 12 lines as rashifal/YYYY-MM-DD.json (order मेष..मीन, each <= ~60 chars), render with `python3 horo.py YYYY-MM-DD/horoscope.png "<वार>, <दिन> <महिना> <साल> (Nepali digits)" rashifal/YYYY-MM-DD.json` (1080x1350). Caption: short Nepali line only, e.g. "🌞 शुभ प्रभात! आजको राशिफल हेर्नुहोस् ✨ (मनोरञ्जनका लागि मात्र) #Rashifal #NepaleseInPerth". All text original, never copied; each news post links its source.
3. Images: ONLY original graphics generated with make.py / horo.py in the GitHub repo binodshrestha1992/nepaleseinperth-images (no stock or news photos). Push to folder YYYY-MM-DD/; URL https://raw.githubusercontent.com/binodshrestha1992/nepaleseinperth-images/main/YYYY-MM-DD/post-NN.png
4. Save batch to /mnt/project-files/posts/YYYY-MM-DD-batch.md
5. Schedule round 1 in Buffer (customScheduled, Facebook type post): horoscope 6:30 AM, then morning news in time order. Each post's time is listed in the batch file. FIRST count pending scheduled posts (list_posts status=scheduled); only 10 may be pending, so schedule only what fits and, if some morning posts don't fit, set a one-off reminder for ~22:05 (after tonight's last post) to add them. Generator scripts: make.py OUTDIR cards.json "7 Dec 2026" (cards = [CATEGORY, headline, subline, nepal|aus|world]); horo.py. Time-sensitive items (e.g. power cuts, 'today' events) go early in the day.
## Midday run (~12:15 PM Perth) — finishes TODAY
6. Check morning posts published OK (list_posts); schedule every post in today's batch file that isn't scheduled/sent yet, at its listed time (skip or shift any time already past). Keep pending <= 10.
7. Post a short summary in the thread only if something failed or needs the person.
