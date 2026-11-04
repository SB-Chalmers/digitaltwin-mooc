// M01 · Smart thermostat — Video 1.3, "Start with something familiar".
// The replica here is "how your home behaves", learned from past days, not a picture of the house.
// Clips: 1 it measures and learns, 2 on a cold day it acts early by itself, 3 the three parts named.

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Today'];
const DAY_T = [1.6, 2.2, 2.8, 3.4, 4.0];     // when each past day is learned
const chips = DAYS.map((d, i) => {
  const g = svg('g', { transform: `translate(${i * 106} 0)` }, $('days'));
  const r = svg('rect', { width: 92, height: 44, rx: 22, fill: '#F5F4FA' }, g);
  const tx = svg('text', { x: 46, y: 30, class: 'day' }, g);
  tx.textContent = d;
  return { g, r, tx };
});

const flakes = [...Array(14)].map((_, i) => ({
  el: svg('circle', { r: 4 + (i % 3), fill: '#FFFFFF' }, $('snow')),
  x: 136 + (i * 53) % 160, v: 26 + (i % 4) * 9, o: (i * 37) % 130,
}));

const packets = [...Array(4)].map(() => svg('circle', { r: 9, fill: '#237F7C' }, $('packets')));
const inLen = $('inPath').getTotalLength(), outLen = $('outPath').getTotalLength();

function arc(k) { // dial arc, 300° sweep from the bottom left
  const a0 = 120 * Math.PI / 180, a1 = a0 + k * 300 * Math.PI / 180, r = 52;
  const p = a => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  return k <= 0 ? '' : `M${p(a0)} A${r} ${r} 0 ${k > 0.6 ? 1 : 0} 1 ${p(a1)}`;
}
function draw(el, k, len) {
  attr(el, { 'stroke-dasharray': `${len} ${len}`, 'stroke-dashoffset': len * (1 - k) });
}
function lerpHex(a, b, k) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(E.lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('');
}
const hhmm = h => `${Math.floor(h)}:${String(Math.floor((h % 1) * 60 / 5) * 5).padStart(2, '0')}`;
// today: heating on at 15:30, about 21° by 18:00
const roomTemp = h => h < 15.5 ? 16 : 16 + 5 * E.clamp((1 - Math.exp(-(h - 15.5) * 1.3)) / (1 - Math.exp(-2.5 * 1.3)));

const clips = [
  { name: 'Measures and learns', end: 5.8 },
  { name: 'Acts on its own', end: 13.4 },
  { name: 'Three parts', end: 15.4 },
];

function render(t) {
  // 1 · it measures, day after day, and learns how the home behaves
  reveal($('home'), E.p(t, 0, 0.8, E.out), 30);
  $('dial').setAttribute('transform', `translate(470 360) scale(${E.p(t, 0.4, 0.5, E.back)})`);
  reveal($('card'), E.p(t, 0.6, 0.7, E.out), 24, 'translate(1000 68)');
  const ink = E.p(t, 1.0, 0.7);
  draw($('inPath'), ink, inLen);
  $('flowIn').setAttribute('opacity', ink > 0 ? 1 : 0);
  $('inPath').setAttribute('marker-end', ink > 0.95 ? 'url(#headT)' : '');
  packets.forEach((c, i) => {
    const k = (((t - 1.4) * 0.5 + i / packets.length) % 1 + 1) % 1;
    const pt = $('inPath').getPointAtLength(k * inLen);
    attr(c, { cx: pt.x, cy: pt.y, opacity: t > 1.4 ? Math.sin(k * Math.PI) : 0 });
  });
  chips.forEach((c, i) => {
    if (i < 5) {
      const k = E.p(t, DAY_T[i], 0.4);
      c.g.setAttribute('opacity', 0.35 + 0.65 * k);
      c.r.setAttribute('fill', lerpHex('#F5F4FA', '#E6F2F1', k));
      c.tx.style.fill = k > 0.5 ? '#237F7C' : '#5D5C72';
    } else {
      const k = E.p(t, 6.0, 0.5, E.out);
      c.g.setAttribute('opacity', k);
      c.r.setAttribute('fill', '#4E479D');
      c.tx.style.fill = '#FFFFFF';
    }
  });
  const dayIdx = DAY_T.filter(d => t >= d).length - 1;
  reveal($('f1'), E.p(t, 2.6, 0.5, E.out), 14, 'translate(36 210)');
  reveal($('f2'), E.p(t, 3.6, 0.5, E.out), 14, 'translate(36 280)');
  reveal($('f3'), E.p(t, 4.6, 0.5, E.out), 14, 'translate(36 350)');

  // 2 · today is cold: it starts early, by itself, and the home is warm at six
  const cold = E.p(t, 6.0, 0.8);
  $('sky').setAttribute('fill', lerpHex('#E9E8F2', '#B9C3D6', cold));
  flakes.forEach(f => {
    const y = 296 + (((t * f.v + f.o) % 140) + 140) % 140;
    attr(f.el, { cx: f.x + Math.sin(t * 1.3 + f.o) * 5, cy: y, opacity: cold });
  });
  reveal($('today'), E.p(t, 6.6, 0.5, E.out), 10);
  reveal($('decision'), E.p(t, 7.3, 0.5, E.out), 10, 'translate(36 458)');
  const ok = E.p(t, 7.9, 0.7);
  draw($('outPath'), ok, outLen);
  $('flowOut').setAttribute('opacity', ok > 0 ? 1 : 0);
  $('outPath').setAttribute('marker-end', ok > 0.95 ? 'url(#headP)' : '');
  const ck = E.p(t, 7.9, 0.8, E.lin);
  const cp = $('outPath').getPointAtLength(ck * outLen);
  attr($('cmd'), { cx: cp.x, cy: cp.y, opacity: ck > 0 && ck < 1 ? 1 : 0 });

  const hk = E.p(t, 7.9, 4.6, E.lin);
  const h = E.lerp(15.25, 18.25, hk);
  const T = t < 7.9 ? 16 : roomTemp(h);
  if (t < 5.8) $('clockText').textContent = DAYS[Math.max(0, dayIdx)];
  else if (t < 7.9) $('clockText').textContent = 'Today';
  else $('clockText').textContent = `${hhmm(h)} · ${Math.round(T)}°`;
  $('dialText').textContent = `${Math.round(T)}°`;
  $('dialArc').setAttribute('d', arc((T - 12) / 12));
  const on = t >= 7.9 && h >= 15.5;
  $('heat').setAttribute('opacity', on ? 0.6 + 0.4 * Math.sin(t * 4) ** 2 : 0);
  $('radBody').setAttribute('fill', on ? '#F3D9A4' : '#DDDBEA');
  $('glow').setAttribute('opacity', E.clamp((T - 16) / 5));
  // home at six: walk in through the door
  const pk = E.clamp((h - 18.0) / 0.2);
  $('person').setAttribute('opacity', t >= 7.9 && h >= 18.0 ? 1 : 0);
  $('personBody').setAttribute('transform', `translate(${E.lerp(200, 300, E.out(pk))} 450)`);
  const done = E.p(t, 12.6, 0.4);
  $('clockBg').setAttribute('fill', lerpHex('#F5F4FA', '#E6F2F1', done));
  $('clockText').style.fill = done > 0.5 ? '#237F7C' : '#4E479D';

  // 3 · the three parts, named
  reveal($('n1'), E.p(t, 13.5, 0.5, E.out), 14);
  reveal($('n2'), E.p(t, 13.9, 0.5, E.out), 14);
  reveal($('n3'), E.p(t, 14.3, 0.5, E.out), 14);
}

Stage.scene({ clips, render });
