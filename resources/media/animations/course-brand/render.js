// Render the course intro or outro for one module (or all) to MP4, full slide 1920 × 1080.
//   node course-brand/render.js intro|outro [--module 01|all] [--fps 30] [--scale 2] [--stills]
//   node course-brand/render.js twin-hero --module none      (no module text; sized by window.__size)
// A scene with several clips writes one file per clip (<scene>-<clip>.mp4), each starting on the
// previous clip's last frame. A clip marked loop: true leaves out its last frame, so it repeats seamlessly.
// Module numbers and titles come from modules.json. Output: course-brand/render/<scene>-m<NN>.mp4
// Same frame-exact approach as _shared/render.js, but full slide and parameterised by module.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const scene = args[0];
const fps = +opt('--fps', 30), scale = +opt('--scale', 2), which = opt('--module', '01');
const here = __dirname, out = path.join(here, 'render');
const mods = JSON.parse(fs.readFileSync(path.join(here, 'modules.json'), 'utf8'));
fs.mkdirSync(out, { recursive: true });

function query(i) {
  const m = mods[i], n = mods[i + 1];
  return new URLSearchParams({
    render: '1', num: m.num, title: m.title,
    next: n ? n.num : '', nextTitle: n ? n.title : 'Your capstone project',
  }).toString();
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale });
  page.on('pageerror', e => { console.error(e); process.exit(1); });
  const list = which === 'all' ? mods.map((_, i) => i) : which === 'none' ? [0] : [mods.findIndex(m => m.num === which)];
  for (const i of list) {
    await page.goto('file://' + path.join(here, scene, 'index.html') + '?' + query(i), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const clips = await page.evaluate(() => window.__clips);
    const size = await page.evaluate(() => window.__size);
    if (size) await page.setViewportSize({ width: size[0], height: size[1] });
    const stage = await page.$('#stage');
    const many = clips.length > 1;
    let start = 0;
    for (const clip of clips) {
      const base = which === 'none' ? scene : `${scene}-m${mods[i].num}`;
      const file = path.join(out, many ? `${base}-${clip.name}.mp4` : `${base}.mp4`);
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', file]);
      const n = Math.round((clip.end - start) * fps);
      for (let f = 0; f <= (clip.loop ? n - 1 : n); f++) {
        await page.evaluate(t => window.__seek(t), start + f / fps);
        ff.stdin.write(await stage.screenshot({ type: 'png' }));
      }
      ff.stdin.end();
      await new Promise(r => ff.on('close', r));
      if (args.includes('--stills')) {
        await page.evaluate(t => window.__seek(t), clip.end);
        await stage.screenshot({ path: file.replace('.mp4', '.png') });
      }
      console.log(`${path.basename(file)}  ${which === 'none' ? '' : mods[i].title}  ${(clip.end - start).toFixed(1)} s`);
      start = clip.end;
    }
  }
  await browser.close();
})();
