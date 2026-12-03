// Stills + animated GIFs for a Wrapped story.
//   node capture.js story.html [more.html ...] [--out export/] [--name subject]
// Writes <out>/<name>/slide-NN.png (1080x1920), summary-card.png, story-animated.gif, story-animated-safe.gif.
// Env: STEP (ms per GIF frame, default 100), ANIM_MS (animation window per slide, 1800), HOLD_S (hold on the
// finished slide, 1.6), GIF_WIDTH (480), GIF_COLORS (128), CHROME_PATH (optional browser binary).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { launch, openStory, parseArgs, outDir, FRAME } = require('./browser');

const STEP = +(process.env.STEP || 100);
const ANIM_MS = +(process.env.ANIM_MS || 1800);
const HOLD_S = +(process.env.HOLD_S || 1.6);
const GIF_WIDTH = +(process.env.GIF_WIDTH || 480);
const GIF_COLORS = +(process.env.GIF_COLORS || 128);
const clip = { x: 0, y: 0, ...FRAME };

(async () => {
  const args = parseArgs(process.argv.slice(2));
  const browser = await launch();
  for (const file of args.files) {
    const dir = outDir(args, file);

    const hi = await openStory(browser, file, { scale: 2.7, safe: false });
    for (let i = 0; i < hi.n; i++) {
      await hi.page.evaluate(([i]) => window.__frame(i, 60000), [i]);
      await hi.page.screenshot({ path: path.join(dir, `slide-${String(i).padStart(2, '0')}.png`), clip });
    }
    fs.copyFileSync(path.join(dir, `slide-${String(hi.n - 1).padStart(2, '0')}.png`), path.join(dir, 'summary-card.png'));
    await hi.ctx.close();

    for (const safe of [false, true]) {
      const { ctx, page, n } = await openStory(browser, file, { scale: GIF_WIDTH / FRAME.width, safe });
      const frames = path.join(dir, safe ? '.frames-safe' : '.frames');
      fs.rmSync(frames, { recursive: true, force: true });
      fs.mkdirSync(frames);
      const list = [];
      let k = 0;
      for (let i = 0; i < n; i++) {
        for (let t = 0; t <= ANIM_MS; t += STEP) {
          await page.evaluate(([i, t]) => window.__frame(i, t), [i, t]);
          const f = path.join(frames, `f${String(k++).padStart(5, '0')}.png`);
          await page.screenshot({ path: f, clip });
          list.push(`file '${path.resolve(f)}'\nduration ${t + STEP > ANIM_MS ? HOLD_S : STEP / 1000}`);
        }
      }
      list.push(list[list.length - 1].split('\n')[0]); // concat demuxer needs the last file repeated
      fs.writeFileSync(path.join(frames, 'list.txt'), list.join('\n') + '\n');
      const gif = path.join(dir, safe ? 'story-animated-safe.gif' : 'story-animated.gif');
      execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(frames, 'list.txt'),
        '-vf', `scale=${GIF_WIDTH}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=${GIF_COLORS}:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`,
        '-loop', '0', gif]);
      fs.rmSync(frames, { recursive: true, force: true });
      console.log(`${gif}  ${n} slides, ${k} frames, ${(fs.statSync(gif).size / 1e6).toFixed(1)} MB`);
      await ctx.close();
    }
    console.log(`${dir}/slide-*.png + summary-card.png at 1080x1920`);
  }
  await browser.close();
})().catch(e => { console.error(e.message || e); process.exit(1); });
