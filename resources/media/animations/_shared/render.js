// Render a DT MOOC animation to one MP4 per clip, frame by frame.
//   node render.js <scene-dir> [--fps 30] [--scale 2] [--out dir] [--stills]
// Each clip starts on the previous clip's last frame, so clips played on click join seamlessly.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const dir = path.resolve(args[0]);
const fps = +opt('--fps', 30), scale = +opt('--scale', 2);
const out = path.resolve(opt('--out', path.join(dir, 'render')));
const name = path.basename(dir);
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1760, height: 720 }, deviceScaleFactor: scale });
  page.on('pageerror', e => { console.error(e); process.exit(1); });
  await page.goto('file://' + path.join(dir, 'index.html') + '?render');
  await page.evaluate(() => document.fonts.ready);
  const clips = await page.evaluate(() => window.__clips);
  const stage = await page.$('#stage');

  let start = 0;
  for (let c = 0; c < clips.length; c++) {
    const file = path.join(out, `${name}-${String(c + 1).padStart(2, '0')}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', file]);
    const n = Math.round((clips[c].end - start) * fps);
    for (let f = 0; f <= n; f++) {
      await page.evaluate(t => window.__seek(t), start + f / fps);
      ff.stdin.write(await stage.screenshot({ type: 'png' }));
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
    if (args.includes('--stills')) await stage.screenshot({ path: file.replace('.mp4', '.png') });
    console.log(`${path.basename(file)}  ${clips[c].name}  ${(clips[c].end - start).toFixed(1)} s`);
    start = clips[c].end;
  }
  await browser.close();
})();
