// Shared timeline for DT MOOC slide animations.
//
// A scene calls Stage.scene({ clips: [{ name, end }], render(t) }).
// render(t) must draw the whole frame from t (seconds) alone, so any frame can be
// rendered on its own. Clips are the click-steps: each one becomes its own MP4.
//
// Preview: open index.html, the clip plays and holds; click or press space for the next.
// Render:  index.html?render  exposes window.__seek(t) and window.__clips for render.js.

const E = {
  clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  lerp: (a, b, k) => a + (b - a) * k,
  // progress of t through [t0, t0 + d], eased
  p(t, t0, d, ease = E.inOut) { return ease(E.clamp((t - t0) / d)); },
  inOut: k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  back: k => { const c = 1.4; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  lin: k => k,
};

function $(id) { return document.getElementById(id); }
function attr(el, o) { for (const k in o) el.setAttribute(k, o[k]); return el; }
function svg(tag, o = {}, parent) {
  const el = attr(document.createElementNS('http://www.w3.org/2000/svg', tag), o);
  if (parent) parent.appendChild(el);
  return el;
}
// fade + rise, the house reveal
function reveal(el, k, rise = 24, base = '') {
  el.setAttribute('opacity', k);
  el.setAttribute('transform', `${base} translate(0 ${(1 - k) * rise})`);
}

const Stage = {
  scene(s) {
    const render = location.search.includes('render');
    document.body.classList.toggle('render', render);
    window.__clips = s.clips;
    window.__seek = t => s.render(t);
    s.render(0);
    if (render) return;

    let i = 0, t0 = performance.now(), start = 0;
    const hud = document.getElementById('hud');
    const tick = now => {
      const end = s.clips[i].end;
      const t = Math.min(end, start + (now - t0) / 1000);
      s.render(t);
      hud.textContent = `${i + 1}/${s.clips.length} · ${s.clips[i].name}` + (t >= end ? ' · click for next' : '');
      requestAnimationFrame(tick);
    };
    const next = () => {
      start = s.clips[i].end;
      i = (i + 1) % s.clips.length;
      if (i === 0) start = 0;
      t0 = performance.now();
    };
    addEventListener('click', next);
    addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'ArrowRight') next(); });
    requestAnimationFrame(tick);
  },
};
