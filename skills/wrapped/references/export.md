# Export: stills, GIF, MP4

## Setup

- **Node 18+** and a browser driver: run `npm i` in `scripts/` (installs `playwright-core`), then `npx playwright install chromium`, or set `CHROME_PATH=/path/to/chrome`. A full `playwright` install works too.
- **ffmpeg** on your PATH.
- **Python 3 with numpy**, for `bpm.py` only.

The scripts launch their own headless browser. They don't attach to a browser you're using, so a background tab being throttled can't stall a long render.

## How capture works

1. Load `story.html?export` (plus `&safe` for the share-safe pass) in a 400×711 viewport.
2. Wait for `document.fonts.ready`.
3. For each slide and each frame time, call `window.__frame(i, ms)`. It shows slide *i*, pauses every animation on the page and seeks it to *ms*, then sets the count-ups to the matching value.
4. Take a screenshot.

This is deterministic: the same input always produces the same frames, with no dropped frames, however slow the machine is.

**Resolution.** Set it with the browser context's `deviceScaleFactor`. A 400×711 frame at 2.7 gives 1080×1920. Use a separate context per scale. Overriding the scale on an existing page through DevTools emulation is unreliable, and can silently give you 400×711 images.

## capture.js: stills and GIF

```bash
node scripts/capture.js story.html --out export/ [--name brand-x]
```

It writes:

- `slide-NN.png`, each slide's finished state at 1080×1920.
- `summary-card.png`, a copy of the last slide.
- `story-animated.gif` and `story-animated-safe.gif`.

The GIF captures the first `ANIM_MS` (1800ms) of each slide at 10 fps, holds on the finished state for 1.6s, and loops forever.

**GIF size.**

- A 9-slide story at 480px wide with 128 colours comes out at about 2 MB.
- To shrink it, use fewer colours (`max_colors=64`), a narrower width (360), or fewer frames (`STEP=125`).
- The palette options `stats_mode=diff` and `diff_mode=rectangle` keep static areas cheap.

## video.js: MP4

```bash
MUSIC=track.wav BPM=128 node scripts/video.js story.html --out export/ [--name brand-x]
```

It writes `story.mp4` and `story-safe.mp4` at 1080×1920, 30 fps, H.264 with yuv420p and faststart, and AAC audio.

**Beat sync.** Each slide lasts `BEATS_PER_SLIDE` beats (default 8), so cuts land on bar lines. At 128 BPM that's 3.75s per slide. The last slide holds for `LAST_S` seconds (default 5) while the music fades out over 2s.

**Length.** Length = (slides − 1) × slide length + LAST_S. Pick the track length to match, or let `-shortest` trim it.

**Without music.** Leave `MUSIC` unset and you get a silent video, which is fine for autoplay feeds.

**Speed.** Rendering takes roughly 1–2 minutes per version on a laptop.

**Pitfalls handled in the script:**

- libx264 needs even pixel dimensions. 711 CSS px is only safe because it's scaled to 1920.
- Frames are piped to ffmpeg, which can close its input early when the audio runs out. That shows up as EPIPE and is handled.

## bpm.py: tempo

```bash
python3 scripts/bpm.py track.wav    # prints e.g. "128.3" and the track length
```

It's a quick onset-autocorrelation estimate, which is good enough to snap slides to bars for most pop and electronic tracks. If the user knows the BPM from the track's source, use theirs.

## Writing a music prompt

Base it on the story length: slides × seconds per slide + about 2s. Example:

> Upbeat, confident electronic pop instrumental for a 40-second year-in-review video. 128 BPM, 4/4, punchy kick on every downbeat, bright synth plucks, a lift every 8 bars, no vocals, no long intro (music starts on beat one), clean ending on the final bar rather than a fade. Feel: celebratory, modern, a little cheeky.

Adjust the genre and mood to the brand: lo-fi for calm brands, cinematic for premium ones, chiptune for retro. Ask the user to check the licence for commercial social use.

## Email delivery

- **No JavaScript.** Email clients don't run it, so the HTML story can't play inline.
- **Inline GIF.** Embed the GIF inline and link it to the hosted story or video.
- **First frame.** Some clients (Outlook desktop) only show a GIF's first frame. Make slide 0 a strong still, or put `summary-card.png` first.
- **Size.** Keep the GIF under about 3 MB so it loads on mobile data.
- **Attachments.** Optionally attach the HTML so the subject can open the interactive version.
- **Many subjects.** Host each story at an unguessable URL, and send a link with a summary-card thumbnail.

## Final file checks

```bash
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate -show_entries format=duration story.mp4
file slide-00.png story-animated.gif   # dimensions
```

Then pull a few frames from the share-safe MP4 and look at them yourself. Sensitive numbers sometimes survive in a corner of one slide.
