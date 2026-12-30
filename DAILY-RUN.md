# NepaleseInPerth daily run (updated 6 Dec 2026, engagement-based plan approved by Binod)

Page: "Nepalese in Perth" Facebook page, Buffer channel 6b13d3728541f09ecb53456f (org 6b13d2fc492195cd12319313, timezone Australia/Perth).
Buffer FREE plan limits: max 10 scheduled posts pending at once; NO first comments (paid feature).
Repo for images/videos: binodshrestha1992/nepaleseinperth-images (public). Raw URL: https://raw.githubusercontent.com/binodshrestha1992/nepaleseinperth-images/main/<path>

## What works (engagement analysis, Dec 2026)
Link-style English news posts reach ~28 people with 0 reactions. The one video reached 1,718. Nepali-language news, room/job listings and community questions do best.

## NO REPEATED NEWS (Binod 11 Dec: "why are you posting same news again, please check your past news and post after confirming")
Before writing ANY batch (evening run) and before any extra post:
1. Read STORIES-COVERED.md and the last 7 days of *-batch.md.
2. For every candidate story, ask: is this the SAME EVENT as one already posted, even from a different source, outlet, angle or headline? If yes, DROP it. Only post a follow-up when there is a genuinely new development (a decision, result, new figures, rule change) and say so in the caption ("Update:" / "अपडेट:").
3. Don't re-post the same story in another format on a later day (e.g. image one day, reel the next). The same story as image + reel on the SAME day is fine.
4. Same-day news recap reels may only recap stories posted that day.
5. After writing the batch, add each new story to STORIES-COVERED.md (date, event, follow-up rule).
If there aren't enough new stories, post fewer: never pad with repeats.

## REEL MIX (Binod approved 10 Dec: 3–4 reels a day, image posts for the rest) — overrides "one reel a day" below
- Each day: 3–4 reels for the day's BIGGEST stories, the rest of the ~15 are image/carousel posts (quick news, visa updates, community posts, rashifal image).
- Reel slots (Perth): 12:00 PM (top story of the day), 5:00 PM (second big story or explainer), 8:00 PM (rota reel below), optional 9:45 PM 4th reel (evergreen/Perth life/trekking-style) when there is a strong story. Image posts fill the other slots, 45 min apart.
- Pick reel topics by impact: visa/work-rule changes, big Nepal news, Perth community events, cricket wins. Short news, listings and questions stay as image posts (more shares/saves).
- Every reel goes to BOTH Facebook (type reel) and TikTok at the same time, same mp4, metadata {"tiktok":{"isAiGenerated":true}}, English voice (anim_reel.py, say_en), AI-voice disclosure, hashtags (FB 3–5, TikTok 8–12), MARA line on visa topics.
- TikTok per day: the 3–4 reels + up to 1–2 photo carousels. Keep each channel's pending queue ≤ 10 (free plan); reels take priority in top-ups.
- Mark reels "REEL" in the batch table with times for FB and TikTok rows.

## Daily plan: 6 core posts + up to 9 extras (target ~15 a day, Binod 8 Dec: "Just queue and post whenever it is ready")
| Time (Perth) | Post |
|---|---|
| 6:30 AM | Nepali rashifal image (horo.py). Short Nepali caption. |
| 12:00 PM | REEL #1: top story of the day (FB + TikTok) |
| 12:45 PM | News #2 or "what this means for you" explainer (visa/work), mixed Nepali/English |
| 7:00 PM | Community post (see weekly rota) |
| 5:00 PM | REEL #2: second big story / explainer (FB + TikTok) |
| 8:00 PM | REEL #3 (every day, see rota) (FB + TikTok) |
| 9:45 PM | optional REEL #4 when a strong story exists |
| 9:00 PM | Community question that invites comments (Nepali/mixed) |

Extras (up to 9 a day): extra news/info posts in Nepali/mixed captions with make.py cards, placed in the gaps between the core slots (e.g. 7:30, 9:00, 10:30, 11:15, 14:00, 15:30, 17:00, 18:15, 21:45), at least 45 min apart, between 6:30 AM and 10 PM. Same compliance checklist, same writing rules. Prefer relevant variety: Nepal news, Nepal cricket, Australian visa/work/rights, Perth/WA, diaspora pride, events. Skip stale items (older than about a week) and don't pad with weak content: fewer good posts beat 15 weak ones. Mark extras "EXTRA" in the batch table.

Weekly community rota at 7 PM: Mon = Perth Community Board (rooms/jobs/buy-sell, "comment your listing"); Tue = newcomer tips thread; Wed = shout-out to a community business/club; Thu = recipe/food question; Fri = "This weekend in Perth": local Nepali events (associations, restaurants, Nepalese United FC, cricket clubs, temples), researched by web search; Sat = photo share ("share your Nepal photo"); Sun = SUNDAY VISA Q&A (recurring hook): invite visa/work questions in comments; next Sunday answer the common ones with general info from official sources + "talk to a registered migration agent" (never personal migration advice).

Competitor lesson (Dec 2026): Perth Nepal (13K followers) grows on casual real-people reels and local events; news alone doesn't grow pages (SBS Nepali reels < 1.5K views). So lean local and human.

Collab/tagging: Buffer's free API can't send Facebook collab invites or reliably tag pages. Write the organisation's name in the caption (e.g. "Nepalese United FC") and list in the batch file which pages to tag/collab; Binod adds the tag or collab invite on Facebook after it posts (or ask him for page IDs to use annotations).

Reels: ONE EVERY DAY at 8 PM (Binod 8 Dec: reels bring more followers), 30–60 s, 1080x1920, Facebook type "reel". The 8 PM news post moves into an extra slot. Daily reel rota:
- Mon = rashifal reel for the day (reel_rashifal.py, voiced; caption marks मनोरञ्जनका लागि मात्र)
- Tue = explainer reel ("what this visa/work change means for you", reel_points.py; MARA line on visa topics)
- Wed = "आजका मुख्य खबर" news roundup reel: 4–5 of the day's top Nepal/Australia items (reel_points.py, tag "NEWS ROUNDUP")
- Thu = PERTH LIFE reel from Binod's own phone footage (he uploads clips; edit with ffmpeg: trim to 30–60 s, vertical crop, Nepali/English captions burned in, push to reels/). If no footage arrived, ask him in the thread once and use a rashifal or explainer reel instead. Shot ideas: momo/thali at a Nepali restaurant, Kings Park/beach sunset with Nepali friends, a cricket/futsal game, a Nepali grocery haul, a community event, "a day in my life working in Perth". Consent from anyone clearly shown.
- Fri = "THIS WEEKEND IN PERTH" events reel (reel_points.py), matching the 7 PM events post
- Sat = "THIS WEEK IN PERTH" reel (recurring hook): 4–6 slides of the week's Nepali-community news/events in Perth
- Sun = SUNDAY VISA Q&A reel: general answers to common questions from official sources + MARA line (reel_points.py)
ANIMATED STYLE (Binod approved 8 Dec: "This one is good"): Tue explainer, Wed news roundup, Fri/Sat Perth reels and Sun visa Q&A use anim_reel.py (motion graphics: animated title, counters, donut charts, checklists, moving background; voiced + original music). Usage: python3 anim_reel.py reels/DATE-name.mp4 reels/DATE-name.json; scene types title/counter/donut/checklist/cta (see the header of anim_reel.py and reels/sample-anim-workrights.json). Only use numbers that come from a named source; put the source + "General information only" (and the MARA line for visa) in the cta note and caption. Check a few frames (ffmpeg -ss) before pushing. Mon rashifal stays reel_rashifal.py; Thu stays Binod's footage.
- reel_rashifal.py OUT.mp4 "<Nepali date>" rashifal/DATE.json (rashifal reel)
- reel_points.py OUT.mp4 spec.json ("what this visa change means for you" etc., 3–6 points)
Reels now include a Nepali AI voiceover (voice.py: Piper TTS, voice ne-google-medium from OpenSLR 43, CC BY-SA 4.0) and an ORIGINAL generated music pad; add `--no-voice` to skip. Every reel caption must include the AI voice disclosure (now English: "🔊 AI-generated voice (Piper TTS / LibriTTS, CC BY 4.0)"). If Binod sends his own voice recording, use it instead of TTS (sync per slide) and drop that line. Save to reels/DATE-name.mp4, push, then schedule with assets [{video:{url, metadata:{title}}}].
Ready: Tue 8 Dec reel: reels/2026-12-08-visa-eoi.mp4 (SkillSelect → ImmiAccount explainer).

## Format changes (Binod 9 Dec: "add few photos to scroll and change the voice to english ... natural flow")
- CAROUSELS: every news/info image post is a multi-image post (swipe): cover from make.py (post-NN.png) + 2 detail slides + a "Follow + Share" end slide from carousel.py (python3 carousel.py DATE/ DATE/carousel.json "D Mon YYYY" -> post-NN-2..4.png). Pass all 4 images as assets in time order, each with alt text. Add "👉 स्वाइप गर्नुहोस्" in the caption. Detail slides use only facts from the named source. Rashifal and community question posts stay single images. "Photos" = our own original graphics/illustrations only; never stock/news photos. If Binod sends his own photos (consent from anyone shown), they can be added as slides.
- REEL VOICE IS ENGLISH: voice.py default NIP_LANG=en (Piper en-us-libritts-high, LibriTTS / OpenSLR 60, CC BY 4.0). Write narration as natural spoken English in "say_en" (short sentences, numbers in words when long, contractions OK); on-screen text in English for reels. Caption disclosure line becomes: "🔊 AI-generated voice (Piper TTS / LibriTTS, CC BY 4.0)". Captions stay Nepali/mixed. For a rashifal reel, write English narration of the 12 lines.

## TikTok (Binod 9 Dec: "post on both, and don't forget to add hashtags")
TikTok channel: nepaleseinperth, Buffer channel 6b18affb5ead0a865d64bd7e. Buffer limit of 10 pending posts is PER CHANNEL (checked 9 Dec), so TikTok has its own 10.
- Every day: the 8 PM reel also goes to TikTok at 8 PM (same mp4), metadata {"tiktok":{"isAiGenerated":true}} (AI voice), caption shorter, English-first with a little Nepali, AI-voice disclosure and MARA line where relevant.
- Plus up to 2 TikTok photo posts a day from the best carousels (visa/work/Perth topics), same 4 images, e.g. 12:00 and 6 PM. Evergreen reels (e.g. trekking, explainers) can be reposted to TikTok on quiet days. Only English-voice reels go to TikTok.
- Top-up runs fill BOTH channels (count pending per channel).

## Hashtags (every post, both channels)
- Facebook: 3–5 relevant hashtags at the end (topic + place + #NepaleseInPerth), e.g. #AustraliaVisa #Perth #NepaleseInPerth.
- TikTok: 8–12 hashtags: topic tags + #NepaleseInPerth #Perth #PerthNepali #Nepal #NepaliTikTok (+ #PerthTikTok when Perth-related). No misleading or unrelated trending tags.

## Australian compliance checklist (Binod's standing rule: apply to EVERY post, reel and image, every run)
- [ ] Copyright: only my own original graphics/text, Binod's own footage, or properly licensed material. No reposted videos, news photos, screenshots of articles, or copyrighted music (reels use silent or royalty-free/licensed audio only). Summarise news in own words; never copy article text.
- [ ] Defamation: report facts as reported by named sources; no accusations, insults or speculation about identifiable people or businesses; criminal matters only as charged/convicted per the source, with "alleged" where applicable.
- [ ] Privacy Act / consent: no names, faces, phone numbers or addresses of private people without their consent. Filmed or event content needs consent from people clearly shown (Binod confirms); blur or skip anyone who hasn't agreed; extra care with children.
- [ ] Migration advice: general information only, from official sources (Home Affairs, legislation). Every visa post/reel ends with: "General information only, not migration advice. Talk to a registered migration agent (MARA) for your situation." Never tell a specific person what to apply for (immigration assistance needs MARA registration). Same caution for tax/legal topics.
- [ ] Australian Consumer Law: no false or misleading claims; community listings carry "Listings are posted by members. Check details yourself; the page doesn't verify or endorse them." Remove clear scams. No price/job claims we can't back.
- [ ] eSafety + Meta Community Standards: no hate, harassment, graphic violence, misinformation or dangerous content; sensitive news (deaths, disasters) written respectfully without graphic detail.
- [ ] AI disclosure: any AI-generated voice or realistic synthetic media is labelled in the caption (and Meta's "AI info" label if prompted).
- [ ] Sponsored/paid collabs: disclose clearly (#ad / "Paid partnership" / Meta branded content tool). Binod must tell me if any post is paid or gifted.
- [ ] Gambling, alcohol, health claims: avoid promoting; no medical/financial advice. Horoscope always marked "मनोरञ्जनका लागि मात्र" (for entertainment only).

## Writing rules
- All text original, never copied. Facts only from real sources found by web search.
- Write in Nepali or mixed Nepali/English (Devanagari), friendly, ending with a question or "शेयर गर्नुहोस्".
- NO URL in the caption (reach penalty). Name the source as plain text: "स्रोत: Onlinekhabar English". Avoid domain-like names (e.g. write "Legit", not "Legit.ng", or Buffer auto-links it). Keep full URLs in the batch file.
- Images: ONLY original graphics (make.py / horo.py) or reels. No stock or news photos.
- Time-sensitive items (power cuts, "today" events) at 12:00.

## Weekly engagement report (every MONDAY, at the start of the Monday evening run; Binod agreed 8 Dec)
1. Pull the last 7 days of Buffer metrics (list_posts status=sent, includeMetrics=true, dueAt last 7 days; plus get_aggregated_post_metrics) for reach/impressions, reactions, comments and shares.
2. Write /mnt/project-files/posts/reports/YYYY-MM-DD-engagement.md: totals vs last week, top 5 posts, worst 5, and results by topic (visa/student, work rights, Perth/WA, Nepal news, cricket, community questions, rashifal, reels) and by time slot.
3. Adjust the content mix for the coming week: more of the topics/slots that reach the most people, fewer of the weakest. Write the change into this file under "Current mix notes" below.
4. Post a short summary (under 80 words) in the thread with the report attached.

TOPIC FOCUS (Binod, 29 Dec: "focus on topic that helps international students, migrants of different country who are in different visa, 485, training, art everything"): reels and carousels should help international students and migrants of ANY nationality on any visa, so write visa explainers that any migrant can follow (English on-screen text, Nepali/mixed caption is fine). Rotate one topic per reel: 485 Temporary Graduate (streams, English, age, when to apply), 407 Training visa, student visa 500 conditions, ART = Administrative Review Tribunal (who can apply, time limits, fees; ALWAYS say 'check your decision letter for your deadline'), bridging visas, 482 Skills in Demand, 491/494 regional, partner visas, work rights and tax for visa holders. Check every rule, fee, age limit and deadline on the official page ON THE DAY (Home Affairs, art.gov.au, Fair Work, ATO). General information only + MARA line; never tell a particular person what to apply for. Dedup in STORIES-COVERED.md (bridging visas and student work hours ran recently).
SOURCE ACCESS (30 Dec): immi.homeaffairs.gov.au now allowed: fetch with curl (headless Chromium is blocked by Akamai), decode \uXXXX and read the JSON 'overview'/'eligibility' blocks; see research/485-facts-2026-12-30.md. art.gov.au is allowed but its server returns an empty reply to this machine: for review topics use Home Affairs review-rights pages and always say 'check the deadline in your decision letter'. 485 reel planned for 31 Dec.
MORE TOPICS (Binod, 29 Dec: "okay any sponsorship field, everything, aged care, chef, skilled occupations everything, how to lodge, everything"): add employer sponsorship in any field (aged care industry labour agreement, chefs/cooks, other skilled occupations: check the occupation list, skills assessment body, salary threshold) and 'how to lodge' walk-throughs of the official steps (ImmiAccount, documents, fees, health/character checks, what happens after). Always from the official Home Affairs / skills-assessor pages on the day, general information + MARA line, no advice to individuals. Extra angles: sponsor/nomination/visa steps explained; 482 vs 186 vs 494; points-tested 189/190/491; WA state nomination; sponsorship SCAMS (being asked to pay for sponsorship is illegal). 8 Dec reel already did SkillSelect to ImmiAccount, so use a different lodging angle. Sources also: Jobs and Skills Australia, WA Migration Services, the assessing authority. Never advertise specific employers or imply sponsorship is guaranteed.
STUDENT TOPICS (Binod, 29 Dec: "fees, universities rules, everything, as this allow students to live a better life, pursue their dream and follow right path"): add visa fees and charges (Home Affairs fee page on the day), tuition basics and refunds (ESOS/Tuition Protection Service), university/provider rules: changing course or provider, attendance and course progress, enrolment (CoE) changes, deferring, academic integrity, OSHC, students' rights (Study Australia, ESOS, Overseas Students Ombudsman), avoiding dodgy agents/providers. Tone: helpful and encouraging, the 'right path'. General information only; name official sources, no advertising of specific providers. Extra angles: CoE cancellation consequences, academic integrity and AI use, free student support services, how to complain (provider first, then the ombudsman that covers that provider: National Student Ombudsman / Overseas Students Ombudsman; check on the day). Rules differ by provider, so always say 'check with your own provider'. Sources also: Department of Education.
LIGHTER TOPICS (Binod, 29 Dec: "nepalese restaurant, help desk sort of like that, provide positive motivation quotes as well, also reality and media life in social media, everything, how people think in nepal, what actually is happening"): visa/work/study stays the main focus; add about 1 lighter piece a day: (a) Nepali restaurants in Perth: factual spotlights only (name, suburb, cuisine) from their own public info; no star ratings, no paid-sounding claims, no photos of their food or people, rotate fairly; (b) HELP DESK post (weekly, e.g. Thursday 7 PM): where to get free help: 000/131 444, Lifeline 13 11 14, Fair Work 13 13 94, Study WA, Legal Aid WA, Tenancy WA, Nepal embassy Canberra; check numbers on the day; (c) positive motivation quote cards: write OUR OWN lines or use old Nepali proverbs (public domain); never copy quotes from living authors, books or songs; (d) 'Social media vs reality' series: life abroad as seen on social media in Nepal vs the real day-to-day (rent, shifts, study load, loneliness, saving money), balanced and kind, no mocking any person or group, no real people's images.
REALITY SERIES episode 1 [BEING MADE by the presenter-video thread: do NOT make your own; schedule its mp4 when it arrives in the project files] (Binod's own words, 29 Dec: "thought easy to earn money, but needs to work day and night, and everything is expensive, back home calculates in nepali and just salary, but here many expenses"): presenter reel with cast man+woman: 'What Nepal thinks' (salary x rupee rate = rich, easy money) vs 'What actually happens' (day and night shifts; rent, food, transport, phone, insurance, tuition come out first). Use round illustrative numbers clearly labelled 'example only'; no real person. Schedule it in an early run (30 or 31 Dec), log in STORIES-COVERED.md, then 1 episode a week on other angles. Also: help desk = answer common comment questions with general info + point to the right service; restaurant posts must say so if any restaurant paid or gave anything.
-> EP 1 READY: reels/reality-easy-money.mp4 (+ .json) on branch claude/project-thread-azllna, also posts/reels/reality-easy-money.mp4. In the 30 Dec run: git checkout FETCH_HEAD -- reels/reality-easy-money.mp4 reels/reality-easy-money.json, commit to main, schedule FB 8 PM 30 Dec as a reel (TikTok too if it's that day's one TikTok reel). Caption: AI-voice line, comment question like 'what do people back home ask you?'; NO 'tag a friend' wording (Meta engagement bait). Log in STORIES-COVERED.md. Unless the presenter thread reports Binod wants changes.
PRESENTER REELS v3 (Binod, 29 Dec): all daily news/explainer reels use presenter_reel.py (in the repo; presenter/README.md has the spec, which uses "cards" not "scenes", plus text limits and face rules). Setup each run: pip install piper-tts numpy. Make: python3 presenter_reel.py reels/DATE-name.mp4 reels/DATE-name.json (~1.5 min). Check stills of every card first. ONE topic per reel, 2-4 cards; card 1 readable from frame 1; points pop in one by one while the presenter points; later cards slide in from the sides; ending = dust off hands + follow ask (never ask for gifts). Spoken lines VERY short (Binod: don't read everything out; details live on the card). Alternate man / woman between reels. Crime/scams: worried/stern faces, mood warn. Deaths/disasters: use anim_reel.py instead (the presenter ending is cheerful). Captions keep the AI-voice line, MARA line on visa, sources; card source 'General information only' (+ 'not migration advice' on visa). Example spec: git show origin/claude/project-thread-azllna:reels/sample-presenter-v3.json (repeats the 29 Dec super story, don't post). Rashifal unchanged.
TIKTOK = ALL VIDEOS (Binod, 30 Dec: "Why animated videos are not in TikTok? They should be there too"): every animated/presenter reel goes to BOTH Facebook and TikTok, overriding any older 'TikTok max 1 reel a day' note. Keep 2-3 TikTok carousels a day as well; TikTok has its own 10-pending limit, so spread reels and carousels at least ~2 h apart (e.g. 9 AM, 12 PM, 2 PM, 4 PM, 6 PM, 8 PM). TikTok reels use metadata tiktok.isAiGenerated true and the AI-voice line.
GROWTH RULES (growth review 30 Dec, Binod asked 'how TikTok helps earn money... improve content and strategies with Facebook'; data 20-30 Dec: carousels useful to ANYONE in Perth/Australia 2.6K-13.5K views, Nepal-only carousels <700, videos 80-500 views ~4 s watch, 0 comments): (1) TikTok carousels 2-3/day on topics useful to any migrant/student/newcomer; 6-8 slides (cover + 4-6 content slides + end); slide 1 = question or promise with a concrete number; last slide = 'Save this' + one easy specific comment question (e.g. 'Which suburb are you in?'), never 'tag a friend' (carousel.py: add "ask":"<question>" to an item for this end slide). (2) Every Monday: take last week's top 2 TikTok carousels, make a 'Part 2' carousel with a new angle + a FB reel on the same topic within 2 days (new angle = new for dedup). (3) TikTok videos (still all of them): hook/answer readable in big text from frame 1, no slow intro, 20-35 s, caption opens with the hook question. (4) Vary presenter/anim colours or layout weekly; a Thursday real-footage reel is priority whenever Binod sends clips. (5) Keep tiktok.isAiGenerated true + AI-voice line; no realistic AI images of people. (6) Monday report adds TikTok carousel vs video, shares, comments, follower counts.
STRATEGY CHANGE (Binod, 29 Dec): student visa, temporary visa, tax and other practical news get the most viewers. From 30 Dec: make 3 animated reels a day (12 PM, 5 PM, 8 PM FB), at least 2 of them on visas / work rights / tax / super / Centrelink-type practical rules, sourced from official pages (Home Affairs, ATO, Fair Work, Services Australia, WA govt). Keep 2-3 TikTok carousels a day on the same topics. TikTok gets EVERY presenter reel too (Binod 30 Dec, see below). Rashifal and crime watch stay as they are. Visa posts keep the MARA line; tax/super posts keep 'information only, not financial advice'. With 3 reels FB has ~8 posts a day: rashifal, 3 reels, 1-2 carousels, max 1 Nepal card, 9 PM question (drop the 7 PM thread if needed to stay at 10 pending). Dedup topics in STORIES-COVERED.md: evergreen visa/tax topics need 2 months between repeats, so rotate angles (e.g. different visa subclass, different deduction).
Current mix notes (updated 28 Dec, see reports/2026-12-28-engagement.md): TikTok PHOTO CAROUSELS went viral (DASP super 12.5K views, Perth NYE 11.4K, shopping hours 3.2K) while TikTok reels get ~150 views: post 2-3 TikTok carousels EVERY day on practical money/visa/Perth what's-on topics people save and share; TikTok reels: ALL of them since 30 Dec (see TIKTOK = ALL VIDEOS). Facebook reels average 224 reach vs 26 for single images and 56 for carousels: AT LEAST 2 FB reels a day (12 PM + 8 PM, 3rd at 5 PM for a strong story); money and practical Perth topics did best. Max 1 single Nepal-news image card a day (they get ~11 reach); put other Nepal news in a roundup reel. Crime watch works as a FB reel (278 reach), not as a TikTok reel. Rashifal at 6:30 AM, nothing else before 9 AM. Questions as A-or-B emoji reactions. Best slots 12-5 PM and 8-10 PM.

## Evening run (~6:47 PM Perth) — prepares TOMORROW
1. Research fresh news (Nepal, Australian visa/work, Perth/WA, Nepali diaspora). Then run the NO REPEATED NEWS check against STORIES-COVERED.md + last 7 batches and drop repeats.
2. Write the day's 6 core posts + up to 9 extras per the plan + rashifal (rashifal/DATE.json, 12 lines मेष..मीन, render horo.py DATE/horoscope.png).
3. Make graphics: make.py DATE/ cards.json "D Mon YYYY" (cards = [CATEGORY, headline, subline, nepal|aus|world]); reels on reel days. Push.
4. Save /mnt/project-files/posts/DATE-batch.md (times, captions, image paths, source URLs) and append the new stories to STORIES-COVERED.md.
5. Count pending scheduled posts first (list_posts status=scheduled). Schedule as many of tomorrow's posts as fit under 10, in time order. Anything left goes in the midday run.
## Top-up runs (9:13 AM, 3:13 PM, 5:13 PM, 10:13 PM Perth; scheduled task "NepaleseInPerth Buffer top-up")
Buffer free plan holds only 10 pending posts, so slots are refilled as posts go out.
a. list_posts status=scheduled and count pending.
b. Fill free slots up to 10 with the next ready, not-yet-scheduled posts from today's batch (future times only), then tomorrow's batch, in time order. Keep the batch's planned time when it is still in the future and fits the 45-min spacing; otherwise skip a today post whose time has passed unless it's still relevant, and move it to the next free gap.
c. Don't write new content in a top-up run; if nothing is ready, do nothing. Mark scheduled rows "(scheduled)" in the batch file.
d. Post in the thread only if something fails.

## Midday run (~12:13 PM Perth) — finishes TODAY
6. Check today's posts published OK; schedule any of today's batch not yet scheduled (future times only). Keep pending <= 10.
7. Post in the thread only if something fails.

## Crime news about Nepalis abroad (Binod asked 25 Dec 2026), also in TikTok videos
- Include 1–2 crime stories a day when there are real ones (skip the day if none). Good formats: a "CRIME WATCH: NEPALIS ABROAD" image card and/or a weekly-style "Crime watch" reel (2–3 stories), posted on FB AND TikTok.
- Trusted sources only: The Kathmandu Post, Kantipur/ekantipur, OnlineKhabar English, Republica, PTI/ABC/SBS/Reuters, or official police/government releases. Never social-media rumours or a single unverified report.
- NO photo of any person (suspect, victim or family). Text-only original graphics.
- Always "alleged"/"accused"; say "not charged"/"not proven" where true; give both sides when disputed. Never call anyone guilty before a conviction.
- Don't name suspects or victims (say "a 22-year-old student"). Never identify victims of sexual offences, children, or families of the dead.
- Skip graphic/gory cases (e.g. the Tokyo stillborn case), suicides, and anything that would shame the community. No hate: never frame crime as about Nepalis as a group, castes, religions or other nationalities.
- Prefer stories with a safety lesson: worker exploitation, trafficking, fake job offers, scam centres, visa/manpower fraud, Nepalis rescued.
- Australia cases: report only what police/court have released, no comment on guilt (contempt/defamation risk).
- Log every crime story in STORIES-COVERED.md like any other story (no repeats).

## Branding (Binod asked 25 Dec 2026)
- logo.png (original badge) is now on every image card (bottom-right) and as a corner watermark on reels.
- anim_reel.py auto-adds a "Please follow our page / NepaleseInPerth / Facebook | TikTok" end card with the logo and voice line. Don't add your own follow scene; set "no_outro": true only if needed.
