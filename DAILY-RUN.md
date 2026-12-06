# NepaleseInPerth daily run (updated 6 Dec 2026, engagement-based plan approved by Binod)

Page: "Nepalese in Perth" Facebook page, Buffer channel 6b13d3728541f09ecb53456f (org 6b13d2fc492195cd12319313, timezone Australia/Perth).
Buffer FREE plan limits: max 10 scheduled posts pending at once; NO first comments (paid feature).
Repo for images/videos: binodshrestha1992/nepaleseinperth-images (public). Raw URL: https://raw.githubusercontent.com/binodshrestha1992/nepaleseinperth-images/main/<path>

## What works (engagement analysis, Dec 2026)
Link-style English news posts reach ~28 people with 0 reactions. The one video reached 1,718. Nepali-language news, room/job listings and community questions do best.

## Daily plan: 6 posts a day
| Time (Perth) | Post |
|---|---|
| 6:30 AM | Nepali rashifal image (horo.py). Short Nepali caption. |
| 12:00 PM | News #1: Nepali or mixed Nepali/English |
| 12:45 PM | News #2 or "what this means for you" explainer (visa/work), mixed Nepali/English |
| 7:00 PM | Community post (see weekly rota) |
| 8:00 PM | News #3 (or a reel on reel days) |
| 9:00 PM | Community question that invites comments (Nepali/mixed) |

Weekly community rota at 7 PM: Mon = Perth Community Board (rooms/jobs/buy-sell, "comment your listing"); Tue = "Ask anything" (visa/work/living Q&A); Wed = newcomer tips thread; Thu = recipe/food question; Fri = weekend plans/events in Perth; Sat = photo share ("share your Nepal photo"); Sun = shout-out to community businesses.

Reels: 3 a week (Tue, Thu, Sat at 8 PM), 30–60 s, 1080x1920, Facebook type "reel":
- reel_rashifal.py OUT.mp4 "<Nepali date>" rashifal/DATE.json (rashifal reel)
- reel_points.py OUT.mp4 spec.json ("what this visa change means for you" etc., 3–6 points)
Save to reels/DATE-name.mp4, push, then schedule with assets [{video:{url, metadata:{title}}}].
A reel is ready for Tue 8 Dec: reels/2026-12-08-visa-eoi.mp4 (SkillSelect → ImmiAccount explainer).

## Writing rules
- All text original, never copied. Facts only from real sources found by web search.
- Write in Nepali or mixed Nepali/English (Devanagari), friendly, ending with a question or "शेयर गर्नुहोस्".
- NO URL in the caption (reach penalty). Name the source as plain text: "स्रोत: Onlinekhabar English". Avoid domain-like names (e.g. write "Legit", not "Legit.ng", or Buffer auto-links it). Keep full URLs in the batch file.
- Images: ONLY original graphics (make.py / horo.py) or reels. No stock or news photos.
- Time-sensitive items (power cuts, "today" events) at 12:00.

## Evening run (~6:47 PM Perth) — prepares TOMORROW
1. Research fresh news (Nepal, Australian visa/work, Perth/WA, Nepali diaspora). Avoid repeating earlier batches.
2. Write the day's 6 posts per the plan + rashifal (rashifal/DATE.json, 12 lines मेष..मीन, render horo.py DATE/horoscope.png).
3. Make graphics: make.py DATE/ cards.json "D Mon YYYY" (cards = [CATEGORY, headline, subline, nepal|aus|world]); reels on reel days. Push.
4. Save /mnt/project-files/posts/DATE-batch.md (times, captions, image paths, source URLs).
5. Count pending scheduled posts first (list_posts status=scheduled). Schedule as many of tomorrow's posts as fit under 10, in time order. Anything left goes in the midday run.
## Midday run (~12:13 PM Perth) — finishes TODAY
6. Check today's posts published OK; schedule any of today's batch not yet scheduled (future times only). Keep pending <= 10.
7. Post in the thread only if something fails.
