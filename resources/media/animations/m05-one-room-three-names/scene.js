// M05 · One room, four names — video 5.1 (hook), replaces m05-one-fan-three-names.
// A complaint from Lab 3 arrives in the campus app. Four systems know the room under four names, so the
// complaints, temperatures and bookings never meet. One identity puts them on one timeline: too hot when
// full. Then the twist: every asset reports OK. What's failing is a process.
// Clips: 1 the complaint; 2 four systems, four names; 3 one identity, one timeline; 4 nothing is broken.

const root = $('root');

// ---------------------------------------------------------------- 1 · the complaint
const phone = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 300, height: 400, rx: 36, fill: C.ink }, phone);
svg('rect', { x: 14, y: 14, width: 272, height: 372, rx: 26, fill: '#FFFFFF' }, phone);
text(phone, 34, 62, 'Campus app', 't24', { style: 'font-weight:800' });
svg('rect', { x: 30, y: 84, width: 240, height: 176, rx: 18, fill: C.amberLt }, phone);
['“The lab next to', 'the stairs on floor', 'two is too hot', 'again.”'].forEach((s, i) =>
  text(phone, 48, 124 + i * 34, s, 't30i', { style: 'font-size:25px;font-weight:600' }));
text(phone, 34, 300, 'Tuesday 14:10', 't24');
const third = svg('g', {}, phone); chip(third, 0, 0, '3rd time this month', { size: 20, fill: C.amber, color: C.ink });

const alexFw = svg('g', {}, root); alexSays(alexFw, ['Why can’t the twin see this coming?'], { r: 40, w: 560 });
const sam = svg('g', {}, root); samAvatar(sam, { r: 52 }); castTag(sam, 'sam', 0, 88);

// ---------------------------------------------------------------- the room
const RX = 880, RY = 330;
const room = svg('g', {}, root);
svg('rect', { x: -120, y: -80, width: 240, height: 160, rx: 14, fill: C.surface, stroke: C.muted, 'stroke-width': 4 }, room);
svg('path', { d: 'M-120 30 h-0 M60 -80 v40', stroke: C.muted, 'stroke-width': 4 }, room);
for (let i = 0; i < 3; i++) svg('rect', { x: -92 + i * 64, y: -50, width: 44, height: 22, rx: 4, fill: C.hair }, room); // benches
for (let i = 0; i < 6; i++) { const pg = svg('g', { transform: `translate(${-90 + i * 36} 46)` }, room); ICON.person(pg, C.purp[0], 0.7); }
const idChip = svg('g', {}, root); chip(idChip, 0, 0, 'one room: chem/C3.012', { size: 26, fill: C.purple, color: '#FFFFFF' });

// ---------------------------------------------------------------- 2 · four systems
function system(title, name, line) {
  const outer = svg('g', {}, root), g = svg('g', {}, outer);
  card(g, 400, 150);
  text(g, 24, 40, title, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  svg('rect', { x: 16, y: 54, width: 368, height: 50, rx: 12, fill: C.purpleLt }, g);
  text(g, 30, 89, name, 'pu', { style: 'font-size:28px;font-weight:800' });
  text(g, 24, 134, line, 't24', { style: `fill:${C.ink}` });
  return { outer, g };
}
const SYS = [
  [system('BMS', 'Lab 3', 'temperature 27.1 °C'), 60, 40, [460, 115]],
  [system('BIM MODEL', 'Room C3.012', 'floor 2 · 64 m² · air from AHU-2'), 1300, 40, [1300, 115]],
  [system('ROOM BOOKING', 'CHEM-2.12', 'Tue 13–16: 48 people'), 60, 470, [460, 545]],
  [system('CAMPUS APP', '“next to the stairs”', '3 complaints this month'), 1300, 470, [1300, 545]],
];
const links = SYS.map(([s, x, y, p]) => {
  const g = svg('g', {}, root);
  const line = svg('line', { x1: p[0], y1: p[1], x2: RX + (p[0] < RX ? -122 : 122), y2: RY + (p[1] < RY ? -40 : 40), 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const q = svg('g', { transform: `translate(${(p[0] + RX) / 2} ${(p[1] + RY) / 2})` }, g); ICON.question(q, 20);
  return { g, line, q };
});
const stuck = text(root, 0, 0, 'Same room? No system can tell.', 't36', { style: `fill:${C.ink}` });

// ---------------------------------------------------------------- 3 · one timeline
const tl = svg('g', {}, root);
const TX = 120, TW = 1240, TY = 120, TH = 420;
card(tl, TW + 160, TH + 120, { x: -60, y: -60 });
text(tl, 0, -14, 'LAB 3 · TWO WEEKS ON ONE TIMELINE', 't24', { style: 'font-weight:800;letter-spacing:1.5px;fill:' + C.purple });
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const FULL = [1, 3, 6, 8];      // afternoons booked for a full class
const COMPL = [1, 6, 8];         // complaints
const dw = TW / DAYS.length;
const lim = svg('g', {}, tl);
const yT = v => TH - 130 - (v - 19) * 28;   // 19 °C at the bottom of the band
svg('line', { x1: 0, y1: yT(24), x2: TW, y2: yT(24), stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, lim);
text(lim, TW + 10, yT(24) + 8, '24 °C', 't24', { style: `fill:${C.ink};font-weight:700` });
const bookG = svg('g', {}, tl), dayG = svg('g', {}, tl), compG = svg('g', {}, tl);
DAYS.forEach((d, i) => {
  text(dayG, i * dw + dw / 2, TH - 40, d, 'mid t24');
  const full = FULL.includes(i);
  svg('rect', { x: i * dw + dw * 0.5, y: TH - 96, width: dw * 0.36, height: 28, rx: 6, fill: full ? C.purple : C.purpleLt }, bookG);
  if (COMPL.includes(i)) { const c = svg('g', { transform: `translate(${i * dw + dw * 0.68} ${yT(27.4) - 34})` }, compG); ICON.cross(c, C.amber, 16); }
});
text(bookG, -10, TH - 76, 'booked', 't24 end');
// temperature: hourly-ish samples, peaks on full afternoons
const pts = [];
for (let h = 0; h <= DAYS.length * 24; h += 2) {
  const day = Math.floor(h / 24), hr = h % 24;
  const occ = hr >= 13 && hr <= 16, base = hr >= 8 && hr <= 18 ? 22 : 20;
  const v = base + (occ ? (FULL.includes(day) ? 5.2 : 1.2) : 0) * Math.sin(Math.PI * Math.min(1, Math.max(0, (hr - 12) / 5)));
  pts.push([h / (DAYS.length * 24) * TW, yT(v)]);
}
const tempPath = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round' }, tl);
const tlCap = text(root, 0, 0, 'Too hot whenever it’s full.', 't36 pu');

// ---------------------------------------------------------------- 4 · nothing is broken
const ok = svg('g', {}, root);
[['AHU-2', 'running'], ['Sensors', 'reporting'], ['Booking system', 'working']].forEach(([a, b], i) => {
  const g = svg('g', { transform: `translate(0 ${i * 96})` }, ok);
  card(g, 520, 80);
  const c = svg('g', { transform: 'translate(46 40)' }, g); ICON.check(c, C.teal, 22);
  text(g, 90, 50, a, 't30i', { style: 'font-weight:700' });
  text(g, 500, 50, b, 't24 end');
});
const okCap = text(ok, 0, -26, 'EVERY ASSET REPORTS OK', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const proc = svg('g', {}, root);
svg('rect', { width: 640, height: 280, rx: 24, fill: '#FFFFFF', stroke: C.amber, 'stroke-width': 4 }, proc);
text(proc, 34, 52, 'THE PROCESS', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
text(proc, 34, 108, 'Keep full rooms comfortable', 't36', { style: `fill:${C.ink}` });
text(proc, 34, 168, '9 hours over 24 °C', 't36', { style: `fill:${C.ink};font-weight:800` });
text(proc, 34, 206, 'while occupied, this week', 't30');
const px = svg('g', { transform: 'translate(586 56)' }, proc); ICON.cross(px, C.amber, 24);
text(proc, 34, 252, 'No system models it.', 't24', { style: `fill:${C.ink};font-weight:700` });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The complaint', end: 4.0 },
  { name: 'Four systems, four names', end: 9.4 },
  { name: 'One identity, one timeline', end: 16.4 },
  { name: 'Nothing is broken', end: 21.0 },
];

function render(t) {
  const c2 = E.p(t, 4.2, 0.6), c3 = E.p(t, 10.8, 0.6), c4 = E.p(t, 16.6, 0.6);
  // 1
  reveal(phone, E.p(t, 0.2, 0.6, E.out) * (1 - c2), 20, 'translate(380 150)');
  pop(third, E.p(t, 1.2, 0.4, E.back), 0, 0, 'translate(150 346)');
  reveal(alexFw, E.p(t, 1.8, 0.5, E.out) * (1 - c2), 12, 'translate(820 240)');
  reveal(sam, E.p(t, 2.8, 0.5, E.out) * (1 - c2), 12, 'translate(900 420)');
  // 2
  const show2 = c2 * (1 - c3);
  room.setAttribute('opacity', show2);
  room.setAttribute('transform', `translate(${RX} ${RY})`);
  SYS.forEach(([s, x, y], i) => reveal(s.outer, E.p(t, 4.6 + i * 0.6, 0.5, E.out) * (1 - c3), 14, `translate(${x} ${y})`));
  const joined = E.p(t, 9.6, 0.5);
  links.forEach((L, i) => {
    L.g.setAttribute('opacity', E.p(t, 7.2 + i * 0.25, 0.4) * (1 - c3));
    attr(L.line, { stroke: joined > 0.5 ? C.purple : C.hair, 'stroke-dasharray': joined > 0.5 ? 'none' : '4 12' });
    L.q.setAttribute('opacity', 1 - joined);
  });
  reveal(stuck, E.p(t, 8.0, 0.5, E.out) * (1 - joined), 10, `translate(${RX - 250} 672)`);
  pop(idChip, E.p(t, 9.7, 0.4, E.back) * (1 - c3), 0, 0, `translate(${RX} ${RY - 112})`);
  // 3
  reveal(tl, c3 * (1 - c4), 16, `translate(${TX} ${TY})`);
  const draw = E.p(t, 11.4, 3.0, E.lin);
  const n = Math.max(2, Math.round(pts.length * draw));
  tempPath.setAttribute('d', 'M' + pts.slice(0, n).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'));
  bookG.setAttribute('opacity', E.p(t, 11.2, 0.5));
  lim.setAttribute('opacity', E.p(t, 11.0, 0.5));
  compG.setAttribute('opacity', E.p(t, 14.4, 0.5));
  reveal(tlCap, E.p(t, 15.0, 0.5, E.out) * (1 - c4), 10, `translate(${TX} 690)`);
  // 4
  reveal(ok, E.p(t, 17.0, 0.6, E.out), 16, 'translate(120 200)');
  reveal(proc, E.p(t, 18.8, 0.6, E.out), 16, 'translate(760 170)');
}

Stage.scene({ clips, render });
