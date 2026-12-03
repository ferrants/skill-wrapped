# skill-wrapped

A [Claude Code](https://docs.anthropic.com/en/docs/claude-code) skill for making a Spotify-Wrapped-style "year in review" story about anything with data: a brand, a shop, a team, a product, an app's users, an open-source project, a podcast, a gym member.

<p align="center">
  <a href="docs/demo.mp4"><img src="docs/demo.gif" width="300" alt="Animated example Wrapped story for a fictional coffee roaster"></a>
</p>

<p align="center"><b><a href="docs/demo.mp4">▶ Watch the full video with music</a></b> (1080×1920, beat-synced)</p>

![All eight slides of the example story](docs/slides.png)

*The example uses fictional data for "Juniper Coffee Roasters". It's the starter story that ships with the skill, exported by the skill's own scripts.*

## Install

```bash
npx skills add ferrants/skill-wrapped
```

## What it does

Claude works through five phases with you:

1. **Interview**: who it's about, who receives it, which period, where it will be shared, what data exists, and which numbers must stay private.
2. **Mine**: pulls candidate stats from your data (SQL, CSVs, APIs, spreadsheets) and keeps a facts ledger, so every number on a slide traces back to a source.
3. **Story**: picks 7–10 slides (headline number, rank, hero, face-off, peak day, personality, summary card…) and writes punchy copy, with a **share-safe** version of every sensitive figure.
4. **Build**: a single self-contained HTML story at 9:16, with tap-through playback, count-up numbers, a sparkline of the year, and a share-safe toggle.
5. **Export**:
   - 1080×1920 PNG stills and a summary card
   - an animated GIF for email
   - a beat-synced MP4 with music for Reels, Stories and LinkedIn

The look is up to you. The skill offers design directions (bold colour blocks, brand-led, editorial, retro receipt, data-art, trading card) and leaves the choice to you and Claude.

## Usage

```
Make a 2026 Wrapped for our top 3 customers from the orders table, share-safe version too
```

```
Turn this CSV of my running log into a year-in-review story I can post
```

```
Build a Wrapped for our open-source repo's contributors from the GitHub API
```

## Requirements

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code)
- For export only:
  - **Node 18+.** Run `npm i` in `skills/wrapped/scripts/`, then `npx playwright install chromium` (or set `CHROME_PATH` to an installed Chrome).
  - **ffmpeg** on your PATH.
  - **Python 3 with numpy**, for the BPM estimator.

## Files

- `skills/wrapped/SKILL.md`: the workflow
- `skills/wrapped/references/`:
  - `questions.md`: interview and data-mining questions
  - `slide-types.md`: slide archetypes
  - `design.md`: style ideas
  - `export.md`: GIF, MP4, music and email details
- `skills/wrapped/assets/starter.html`: a working example story with fictional data
- `skills/wrapped/scripts/`:
  - `capture.js`: stills and GIFs
  - `video.js`: MP4
  - `bpm.py`: tempo estimate

## License

MIT
