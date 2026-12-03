// Shared helpers for capture.js and video.js: launch a dedicated headless Chromium and open a story page.
const path = require('path');
const fs = require('fs');

function loadPlaywright() {
  for (const mod of ['playwright', 'playwright-core']) {
    try { return require(mod); } catch (_) { /* try next */ }
  }
  console.error('Install a browser driver first:  npm i playwright-core  (then npx playwright install chromium, or set CHROME_PATH)');
  process.exit(1);
}

async function launch() {
  const { chromium } = loadPlaywright();
  const opts = { headless: true };
  if (process.env.CHROME_PATH) opts.executablePath = process.env.CHROME_PATH;
  return chromium.launch(opts);
}

// 400x711 CSS px story frame; scale 2.7 -> 1080x1920
const FRAME = { width: 400, height: 711 };

async function openStory(browser, file, { scale, safe }) {
  const ctx = await browser.newContext({ viewport: FRAME, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  const url = `file://${path.resolve(file)}?export${safe ? '&safe' : ''}#0`;
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const n = await page.evaluate(() => {
    if (typeof window.__frame !== 'function') throw new Error('story is missing window.__frame (see starter.html)');
    return document.querySelectorAll('.slide').length;
  });
  return { ctx, page, n };
}

function parseArgs(argv) {
  const args = { files: [], out: 'export', name: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--name') args.name = argv[++i];
    else args.files.push(argv[i]);
  }
  if (!args.files.length) {
    console.error('usage: node <script> story.html [more.html ...] [--out export/] [--name subject]');
    process.exit(1);
  }
  return args;
}

function outDir(args, file) {
  const name = args.files.length > 1 || !args.name ? path.basename(file, '.html') : args.name;
  const dir = path.join(args.out, name);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

module.exports = { launch, openStory, parseArgs, outDir, FRAME };
