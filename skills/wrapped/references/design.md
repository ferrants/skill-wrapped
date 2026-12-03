# Design ideas

None of this is required. Pick a direction that suits the subject and the sender, or follow their brand. These are starting points to discuss with the user.

## Directions

**Bold colour blocks**

- Each slide a different flat, saturated background, chunky display type and big numbers.
- Energetic and very shareable. This is the classic Wrapped feel.
- Works best with 5–6 colours that share a dark "ink" colour for text.

**Brand-led**

- The subject's own colours, logo lockup and typeface.
- Feels like a gift from their own team.
- Check that brand colours have enough contrast for small text.

**Editorial**

- Off-white or black, a serif display face, thin rules, small caps kickers and generous space.
- Premium and calm. Good for B2B, finance or luxury.

**Retro / receipt / ticket**

- Monospace type, dotted rules, a "printed" summary card, and barcodes or stamps as decoration.
- Good for commerce.

**Data-art**

- The data is the decoration. Use the whole year as a line, a heatmap of days, a ring of months, or a dot per order.
- Good for subjects with dense daily data.

**Trading card**

- The summary is a collectible card, with stats as "attributes" and a rarity badge for the rank.
- Fun for communities and games.

**Dark night mode**

- Deep navy or black with one neon accent and stars or noise texture.
- Good for the "personality" or late-night slides even inside another direction.

## Type

- **Pairing.** Pair a characterful display face for numbers and headlines with a plain sans for small text.
- **Free display faces** (Google Fonts): Bricolage Grotesque, Space Grotesk, Archivo Black, Syne, Unbounded, Fraunces (serif), DM Serif Display, Anton, Bebas Neue (condensed).
- **Free small-text faces:** Inter, DM Sans, IBM Plex Sans, Manrope.
- **Fallbacks.** Fonts load over the network. Wait for `document.fonts.ready` before you measure or capture, or the first frames render in fallback fonts.
- **Numbers.** Use tabular figures (`font-variant-numeric: tabular-nums`) for count-ups, so the digits don't jiggle while they count.

## Motion ideas

All of these work with CSS animations and therefore with deterministic export.

- **Entrances:**
  - Pop-in (translate and scale with an overshoot curve).
  - A zoom-from-huge for the rank number.
  - Staggered chips.
- **Counters:** count-ups on the hero numbers, with an ease-out over about 1.3s.
- **Drawing:** draw-on sparklines (`stroke-dasharray` with `pathLength=1`), and bars that grow from zero (`scaleX`).
- **Background:** blobs that scale in behind the text, and slowly rotating sunbursts or gradients.
- **Timing:** hold the finished state for at least 1.5s, so screenshots and GIF frames land on something readable.
- **Reduced motion:** respect `prefers-reduced-motion` in the live HTML.

## Graphics

- **Icons:** inline SVG icons (Lucide, Tabler and Heroicons are all MIT-licensed) for personality slides.
- **Shapes:** simple geometry (circles, wedges, stripes) layered behind the text adds depth without assets.
- **Product art:** photos of products or album art make it personal. Check the rights, and crop to a consistent shape.
- **Repeated subjects:** avoid anything that has to be hand-made per subject when there are many of them.

## Layout guardrails

- **Safe margins.** Keep text off the top 60px (progress bars, platform UI) and off the bottom 30px.
- **Big numbers** are usually 90–200px in a 400px-wide frame. Test the longest one.
- **Body text** at 18–24px reads on a phone, and around 12px is the floor for fine print.
- **Line count.** One headline, one line of context and one footnote per slide. If it needs more, split the slide.
