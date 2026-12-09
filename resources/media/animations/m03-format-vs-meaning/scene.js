// M03 · Format is not meaning — Video 3.6 ("Every system speaks its own language", "APIs", "Format is not meaning").
// Six systems, six languages. Through their APIs, a translator (FME, or Sam's own code) gets them all into JSON:
// the format matches. But the BMS calls the room "Lab 3", the BIM "C3.012" and room booking "CHEM-2.12", and nothing
// says that's one room. Fixing the meaning is Module 5.
// Clips: 1 six languages; 2 APIs and a translator; 3 the format matches; 4 three names, one room?
const root = $('root');
const SYS = [
  ['BIM', 'IFC', 'C3.012'], ['BMS', 'BACnet', 'Lab 3'], ['Room booking', 'REST API', 'CHEM-2.12'],
  ['Gateway', 'MQTT + JSON'], ['Twin graph', 'DTDL'], ['Maintenance', 'Export to .xlsx'],
];
const SW = 330, SH = 112;
const sys = SYS.map(([n, lang, name], i) => {
  const left = i < 3, x = left ? 40 : 1040, y = 40 + (i % 3) * 170;
  const g = svg('g', { transform: `translate(${x} ${y})` }, root);
  card(g, SW, SH);
  text(g, 26, 46, n, '', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
  const lg = svg('g', {}, g);
  svg('rect', { x: 26, y: 62, width: lang.length * 13 + 30, height: 34, rx: 10, fill: C.surface }, lg);
  text(lg, 41, 87, lang, '', { style: `font-size:22px;font-family:monospace;fill:${C.muted}` });
  const js = svg('g', {}, g);
  svg('rect', { x: 26, y: 62, width: 100, height: 34, rx: 10, fill: C.tealLt }, js);
  text(js, 41, 87, 'JSON', '', { style: `font-size:22px;font-family:monospace;font-weight:700;fill:${C.teal}` });
  const api = svg('g', { transform: `translate(${left ? SW : 0} ${SH / 2})` }, g);
  svg('rect', { x: -22, y: -16, width: 44, height: 32, rx: 8, fill: C.teal }, api);
  text(api, 0, 7, 'API', 'mid wh', { style: 'font-size:16px;font-weight:800' });
  const wire = svg('path', { d: left ? `M${x + SW + 22} ${y + SH / 2} C ${x + SW + 120} ${y + SH / 2}, 560 266, 600 266` : `M${x - 22} ${y + SH / 2} C ${x - 120} ${y + SH / 2}, 920 266, 880 266`, fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, root);
  let nm = null;
  if (name) { nm = svg('g', {}, root); chip(nm, [430, 740, 1040][i], 530, name, { size: 26, fill: C.amberLt, color: C.ink }); }
  return { g, lg, js, api, wire, nm, x, y };
});
const tr = svg('g', { transform: 'translate(600 196)' }, root);
svg('rect', { width: 280, height: 140, rx: 20, fill: C.teal }, tr);
text(tr, 140, 60, 'Translator', 'mid wh', { style: 'font-size:30px;font-weight:800' });
text(tr, 140, 98, 'FME or Sam’s code', 'mid wh', { style: 'font-size:22px' });
const ok = svg('g', {}, root);
chip(ok, 740, 400, 'format ✓', { size: 30, fill: C.tealLt, color: C.teal });
const q = svg('g', {}, root);
[600, 900].forEach(x => text(q, x, 542, '=?', 'mid', { style: `font-size:32px;font-weight:800;fill:${C.amber}` }));
text(q, 740, 612, 'Same room? Nothing says so.', 'mid', { style: `font-size:32px;font-weight:800;fill:${C.ink}` });
const m5 = svg('g', {}, root);
chip(m5, 740, 672, 'meaning: Module 5', { size: 26, fill: C.purpleLt, color: C.purple });

const clips = [{ name: 'Six languages', end: 4.0 }, { name: 'APIs and a translator', end: 8.0 }, { name: 'The format matches', end: 11.0 }, { name: 'Three names, one room?', end: 15.4 }];
function render(t) {
  const kq = E.p(t, 11.4, 0.5);
  sys.forEach((S, i) => {
    reveal(S.g, E.p(t, 0.2 + i * 0.4, 0.5, E.out), 14, `translate(${S.x} ${S.y})`);
    S.api.setAttribute('opacity', E.p(t, 4.4 + i * 0.2, 0.3));
    attr(S.wire, { opacity: E.p(t, 5.4 + i * 0.15, 0.4) * (1 - 0.6 * kq), 'stroke-dashoffset': -t * 30 });
    const kj = E.p(t, 8.4 + i * 0.25, 0.4);
    S.lg.setAttribute('opacity', 1 - kj); S.js.setAttribute('opacity', kj);
    if (S.nm) reveal(S.nm, E.p(t, 11.8 + i * 0.5, 0.4, E.out), 8);
    S.g.querySelector('rect').setAttribute('stroke', S.nm && kq > 0.5 ? C.amber : C.hair);
  });
  reveal(tr, E.p(t, 5.0, 0.5, E.out), 12, 'translate(600 196)');
  reveal(ok, E.p(t, 10.0, 0.5, E.out), 8);
  reveal(q, E.p(t, 13.4, 0.5, E.out), 8);
  reveal(m5, E.p(t, 14.4, 0.5, E.out), 8);
}
Stage.scene({ clips, render });
