---
name: wrapped
description: "Make a Spotify-Wrapped-style 'year in review' story for anything with data: a brand, store, team, product, app's users, open-source project, podcast, gym member, customer account. Interviews for what to include, mines the data for the stats worth showing, writes the story, then builds an animated 9:16 HTML story and exports it to PNG stills, an animated GIF for email, and a beat-synced MP4 with music for social. Use whenever someone asks for a 'Wrapped', 'year in review', 'year in numbers', 'recap story', 'your 2026 in data', a shareable stats card or story, end-of-year customer recap, or wants to turn a pile of metrics into something people would actually post — even if they never say the word 'Wrapped'."
---

# Wrapped

A Wrapped is a short, tappable story (about 8–10 slides, 5 seconds each) that tells someone what their year looked like, in a way that makes them want to share it. The hard part is not the HTML. It's finding the 6–8 facts that are true, surprising and flattering enough to post, and saying each one in a single breath.

The work runs in five phases. Do them in order: design choices are cheap to change at the end, but a story built on the wrong stats has to be thrown away.

1. **Interview**: who it's for, where it goes, what data exists, and what must stay private.
2. **Mine**: pull candidate stats and keep a facts ledger.
3. **Story**: pick the slides and write the copy.
4. **Build**: one self-contained HTML story.
5. **Export**: stills, GIF, MP4, then a final check.

## 1. Interview

Ask only what you can't find yourself. If the request or the project already answers a question, use that answer and move on. Read [references/questions.md](references/questions.md) for the full question bank. The questions that change the most are:

- **Subject and reader.** Who is the Wrapped *about*, and who *receives* it? They're often different, for example a brand's recap sent to its agency, or a member's recap sent by the gym. The reader decides the tone and what counts as private.
- **Period.** Usually a calendar year to date. Note any data that starts mid-period, because "this year" then needs an honest label.
- **Where it will be seen.** Email (GIF plus stills), social (MP4 9:16), a web page (the HTML itself), or print (stills). This decides the export formats.
- **Data sources and access.** Databases, CSVs, analytics exports, APIs, or a spreadsheet the user pastes in. If there's no real data yet, offer to mock it with clearly fictional numbers so the user can react to the design first.
- **Privacy and share-safety.** Which numbers is the subject happy to make public? Revenue and costs usually aren't; percentages, ranks and ratios usually are. Plan a **share-safe mode** from the start rather than bolting it on.
- **Benchmarks.** Is there a peer group to rank against ("Top 4% of shops")? Who is in it, and is the group's size itself confidential?
- **Brand and voice.** Are there colours, fonts or a logo to use, and any words to avoid? Is it playful or understated?
- **Music.** For video: does the user have a track, or should you write a prompt they can take to a music generator or library?

## 2. Mine the data

Pull far more candidates than you'll use, then choose. [references/slide-types.md](references/slide-types.md) lists the slide archetypes and the data each one needs. Use it as a shopping list.

Keep a **facts ledger** (`facts.md` next to the story) as you go. Each line holds the claim as it will appear, the exact value, the query or file it came from, and the date window. Every number on a slide must trace back to a line in the ledger. Wrapped stories get forwarded and screenshotted, so a wrong number lives forever. The ledger is also how you answer "where did this come from?" a week later.

Things that go wrong when mining:

- **Partial periods.** A source that starts on Jan 9 or is missing November can't power a "this year vs last year" claim. Label the window honestly, or drop the comparison.
- **Mixed units.** Ranks and sums across currencies, time zones or unit sizes are wrong unless you normalize them first. Say what you converted, and at what rate, in the fine print.
- **Attribution.** If activity is recorded at a parent level (an agency, an organization, a household), don't credit all of it to one child. If you can't split it honestly, leave that slide out for that subject.
- **Template leakage.** When you make several Wrappeds, copy that was true for one subject (a label, a hardcoded percentage, a caption) easily survives into the next. Keep every subject-specific string in data, not in the template.
- **Outliers and junk.** Filter out test accounts, refunds, internal users and bots before you compute "biggest" and "first" anything. Leave out anything that names a real person or celebrity unless the subject chose it.

## 3. Write the story

**The arc.** A good default order:

1. Title card (the subject's name, big)
2. The headline number
3. Where they rank
4. Their hero (product, song, member, feature)
5. A face-off or surprise (A vs B, or a plot twist)
6. How people found them (search term, referrer, channel)
7. Their peak moment
8. A personality or archetype
9. An optional "human" stat (time saved, distance, streak)
10. A summary card built for screenshots

Drop any slide whose data is weak. Seven strong slides beat ten padded ones.

**Copy rules:**

- **One idea per slide.** Use one big number or phrase, one line of context, and at most one small footnote.
- **Make it about them.** Write in the second person: "You sold", "Your biggest day".
- **Give every number a "so what".** "One every 9 minutes", "4.7× an average day", "Same bean. The decaf won."
- **Make the persona specific and evidence-based.** "The Sunday Brewer: 1 in 3 orders lands on a Sunday morning" beats "The Early Bird". Base it on a real pattern in the data: time of day, day of week, a repeat behaviour, or a category mix.
- **Rank with percentiles.** Write "Top 7%". Only rank on metrics where the subject actually does well, and never invent a peer group. Don't show "#12 of 391": it reveals the size of the group, which the platform may not want public.
- **Convert big abstractions into something human.** Hours become miles walked or flights taken; units become "one every N minutes"; data becomes stacked phone heights. Be conservative: an understated, defensible conversion is more shareable than an inflated one.
- **Write a share-safe version of each sensitive line.** Swap a raw figure for a ratio, a growth percentage or a rank: "$1.2M" becomes "+31%", and "$18,400 in a day" becomes "6× an average day".
- **Keep the fine print short.** Note the data window, sources, any conversions, and that rankings are anonymous.

Show the user the slide list with copy and the ledger values *before* building. It's a two-minute review that saves a re-render cycle.

## 4. Build the HTML

Start from [assets/starter.html](assets/starter.html). It's a working story player with fictional data. It holds the playback machinery, which you should keep, and some example slides, which you should replace. Read the comment block at the top of the file. Its job:

- **9:16 frame.** Uses a fixed 400×711 CSS-pixel story, so export scales it to 1080×1920 at device scale 2.7.
- **Playback.** Tap or arrow keys to move, auto-advance, progress bars, and a pause button.
- **Share-safe swap.** `<span class="m" data-safe="…">raw</span>` swaps on the toggle or with `?safe`.
- **Count-up numbers.** Any element with class `count` animates from 0 to its value. The number's prefix, suffix and separators are preserved.
- **Fit to width.** `.fit` shrinks a headline until it fits on one line, so names never break mid-word.
- **Sparkline.** An optional daily series in `DAILY` draws a line chart of the whole period.
- **Export hooks.** `?export` hides the chrome. `#N` opens slide N paused. `window.__frame(i, ms)` seeks slide *i*'s animations to *ms*, which is what makes frame-by-frame capture deterministic.

**The export contract.** Animations must be CSS animations or transitions, or anything else the Web Animations API can seek. Count-ups must go through `counters()`. Avoid `setTimeout`-driven and `requestAnimationFrame`-driven motion that `__frame` can't control, or the GIF and MP4 will stutter or freeze.

**Design is open.** The starter's look is a placeholder. [references/design.md](references/design.md) has directions to choose from (bold colour blocks, editorial, retro, data-art, brand-led), type pairings and motion ideas. Pick with the user, or use their brand. Whatever you choose:

- **Contrast.** Keep text readable on every background, because these get viewed on phones in sunlight.
- **Safe margins.** Keep important content off the top 60px, where progress bars and platform UI sit, and off the bottom 30px.
- **Line breaks.** Test the longest name and the longest number for wrapping. Check this in a screenshot, not in your head.
- **Several subjects.** Generate one HTML file per subject from a data file and the template, so a fix to the template reaches every subject.

Check the build by screenshotting every slide at its final frame (`scripts/capture.js` does this) and looking at them. Look for clipped text, overlaps, numbers that wrapped, and leftover copy from another subject.

## 5. Export

See [references/export.md](references/export.md) for details and pitfalls. The scripts live in `scripts/` and need Node 18+, ffmpeg, and a browser driver: run `npm i` in `scripts/` once, then `npx playwright install chromium` (or set `CHROME_PATH` to an installed Chrome). `bpm.py` needs Python 3 with numpy.

```bash
# PNG stills at 1080x1920 plus the animated GIF (full and share-safe)
node scripts/capture.js story.html --out export/

# MP4 at 1080x1920, 30fps, with music; slide length snaps to the beat
python3 scripts/bpm.py track.wav           # prints tempo, e.g. 128.0
MUSIC=track.wav BPM=128 node scripts/video.js story.html --out export/
```

**Which format goes where:**

| Destination | Use |
|---|---|
| Email | The animated GIF inline, kept under ~3 MB, plus `summary-card.png`. JavaScript never runs in email, and some clients (Outlook desktop) only show a GIF's first frame. Make sure slide 0 works as a still. |
| Social (Reels, Stories, LinkedIn) | The MP4 |
| Web | Host the HTML, ideally at an unguessable per-subject URL if the numbers are private |

**Music.** If the user has no track, write them a prompt for a music generator. Include genre, mood, BPM, length (slides × seconds per slide + 2s), "instrumental, no vocals", a clear downbeat on every bar, and a clean ending rather than a fade. An example is in `references/export.md`.

## Final check

Before handing anything over:

- **Numbers match the ledger.** Every number on every slide matches `facts.md`, in both modes.
- **Share-safe hides everything sensitive.** Scrub through the share-safe GIF and MP4 frame by frame, not just the HTML.
- **No leftover copy.** Nothing from another subject or the starter's example remains.
- **Links resolve.** Every URL, handle or call to action on the summary card is real. A footer pointing at a page that doesn't exist is the most common last-minute embarrassment.
- **Files are usable.** File sizes suit their destination, the video has audio, the duration is what you expect, and the first frame stands on its own.

When you report back, list the files, the headline facts, and any judgment calls the user should know about: a slide dropped for weak data, a conversion rate, a comparison you couldn't make honestly.
