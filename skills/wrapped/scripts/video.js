// 1080x1920 30fps MP4 for a Wrapped story (full + share-safe), optionally with music, cuts snapped to the beat.
//   MUSIC=track.wav BPM=128 node video.js story.html [more.html ...] [--out export/] [--name subject]
// Env: MUSIC (audio file, optional), BPM (default 128), BEATS_PER_SLIDE (default 8), LAST_S (summary hold, 5),
// FPS (30), FADE_S (audio fade-out, 2), CHROME_PATH (optional browser binary).
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { launch, openStory, parseArgs, outDir, FRAME } = require('./browser');

const FPS = +(process.env.FPS || 30);
const BPM = +(process.env.BPM || 128);
const SLIDE_S = (+(process.env.BEATS_PER_SLIDE || 8) * 60) / BPM;
const LAST_S = +(process.env.LAST_S || 5);
const FADE_S = +(process.env.FADE_S || 2);
const MUSIC = process.env.MUSIC;
const clip = { x: 0, y: 0, ...FRAME };

function encoder(out, totalS) {
  const args = ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-'];
  if (MUSIC) args.push('-i', MUSIC, '-map', '0:v', '-map', '1:a',
    '-af', `afade=t=out:st=${Math.max(0, totalS - FADE_S).toFixed(2)}:d=${FADE_S}`, '-c:a', 'aac', '-b:a', '192k', '-shortest');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out);
  const p = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  p.stdin.on('error', e => { if (e.code !== 'EPIPE') throw e; }); // ffmpeg may stop reading once audio ends
  const done = new Promise((res, rej) => p.on('close', c => (c ? rej(new Error(`ffmpeg exited ${c}`)) : res())));
  return { stdin: p.stdin, done };
}

const write = (s, buf) => new Promise(res => (s.write(buf) ? res() : s.once('drain', res)));

(async () => {
  const args = parseArgs(process.argv.slice(2));
  if (MUSIC && !fs.existsSync(MUSIC)) throw new Error(`MUSIC file not found: ${MUSIC}`);
  const browser = await launch();
  for (const file of args.files) {
    const dir = outDir(args, file);
    for (const safe of [false, true]) {
      const { ctx, page, n } = await openStory(browser, file, { scale: 2.7, safe });
      const total = SLIDE_S * (n - 1) + LAST_S;
      const out = path.join(dir, safe ? 'story-safe.mp4' : 'story.mp4');
      const enc = encoder(out, total);
      for (let i = 0; i < n; i++) {
        const frames = Math.round((i === n - 1 ? LAST_S : SLIDE_S) * FPS);
        for (let f = 0; f < frames; f++) {
          await page.evaluate(([i, t]) => window.__frame(i, t), [i, (f * 1000) / FPS]);
          await write(enc.stdin, await page.screenshot({ type: 'jpeg', quality: 95, clip }));
        }
      }
      enc.stdin.end();
      await enc.done;
      console.log(`${out}  ${total.toFixed(1)}s, ${SLIDE_S.toFixed(2)}s/slide, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB${MUSIC ? '' : ' (no music)'}`);
      await ctx.close();
    }
  }
  await browser.close();
})().catch(e => { console.error(e.message || e); process.exit(1); });
