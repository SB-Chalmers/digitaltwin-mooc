// M03 · Edge or cloud — Video 3.6 ("On site, in seconds", "In the cloud, overnight", "Edge and cloud").
// A fume cupboard in Lab 2 loses airflow: the alarm and the extract boost happen on site in two seconds, and keep
// working when the internet is down. Comparing energy use across all twenty buildings runs in the cloud overnight.
// The gateway Sam installed is where the two meet.
// Clips: 1 on site, in seconds; 2 in the cloud, overnight; 3 edge and cloud.
const root = $('root');
// ---------------------------------------------------------------- left: on site
const L = svg('g', {}, root);
card(L, 640, 560, { x: 20, y: 20 });
text(L, 50, 70, 'ON SITE · THE EDGE', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.teal}` });
const lab = svg('g', { transform: 'translate(60 110)' }, L);
svg('rect', { width: 300, height: 220, rx: 14, fill: C.surface, stroke: C.hair, 'stroke-width': 2 }, lab);
text(lab, 20, 40, 'Lab 2', '', { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
const fumeG = svg('g', { transform: 'translate(110 80)' }, lab); fumeIcon(fumeG, 80, C.teal);
const alarm = svg('g', { transform: 'translate(150 200)' }, lab);
svg('rect', { x: -130, y: -26, width: 260, height: 52, rx: 14, fill: C.amber }, alarm);
text(alarm, 0, 9, 'Airflow lost: alarm', 'mid', { style: `font-size:22px;font-weight:800;fill:${C.ink}` });
const gw = svg('g', { transform: 'translate(440 160)' }, L);
svg('rect', { width: 180, height: 110, rx: 16, fill: C.teal }, gw);
text(gw, 90, 48, 'Gateway', 'mid wh', { style: 'font-size:26px;font-weight:800' });
text(gw, 90, 82, 'on site', 'mid wh', { style: 'font-size:20px' });
const loop = svg('path', { d: 'M360 200 C 400 200, 400 215, 440 215 M440 235 C 400 235, 400 300, 360 300', fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, L);
const boost = svg('g', {}, L);
chip(boost, 210, 380, 'extract boosted', { size: 26, fill: C.tealLt, color: C.teal });
const clock = svg('g', { transform: 'translate(110 470)' }, L);
svg('circle', { r: 40, fill: '#FFFFFF', stroke: C.ink, 'stroke-width': 5 }, clock);
const hand = svg('line', { x1: 0, y1: 0, x2: 0, y2: -28, stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, clock);
text(L, 170, 466, '2 seconds', '', { style: `font-size:36px;font-weight:800;fill:${C.ink}` });
text(L, 170, 500, 'and it works with the internet down', 't24');
const cut = svg('g', { transform: 'translate(540 110)' }, L);
svg('line', { x1: -30, y1: 0, x2: 30, y2: 0, stroke: C.hair, 'stroke-width': 6, 'stroke-dasharray': '6 8' }, cut);
ICON.cross(cut, C.amber, 16);
text(cut, 0, -26, 'internet down', 'mid t24', { style: 'font-size:20px' });
// ---------------------------------------------------------------- right: the cloud
const R = svg('g', {}, root);
card(R, 680, 560, { x: 700, y: 20 });
text(R, 730, 70, 'IN THE CLOUD', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
const moon = svg('g', { transform: 'translate(1320 64)' }, R);
svg('path', { d: 'M8 -22 A24 24 0 1 0 22 10 A18 18 0 1 1 8 -22 Z', fill: C.purple }, moon);
text(R, 1290, 72, 'overnight', 'end t24');
text(R, 730, 118, 'Energy per m², all 20 buildings', 't30i', { style: 'font-weight:700' });
let s = 2; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
const vals = Array.from({ length: 20 }, (_, i) => 60 + r() * 140 + (i === 12 ? 90 : 0)).sort((a, b) => b - a);
const chemRank = vals.indexOf(Math.max(...vals));
const bars = vals.map((v, i) => svg('rect', { x: 740 + i * 30, y: 470 - v, width: 22, height: v, rx: 4, fill: i === chemRank ? C.amber : C.purpleLt }, R));
svg('line', { x1: 730, y1: 470, x2: 1350, y2: 470, stroke: C.hair, 'stroke-width': 3 }, R);
const topC = svg('g', {}, R);
chip(topC, 900, 200, 'chemistry: highest, why?', { size: 22, fill: C.amberLt, color: C.ink });
text(R, 730, 512, 'two years of history · lots of computing', 't24');
text(R, 730, 546, 'shared with Alex, Sam, the director', 't24');
// ---------------------------------------------------------------- bottom: the rule
const rule = svg('g', {}, root);
chip(rule, 340, 640, 'urgent, must work offline', { size: 28, fill: C.tealLt, color: C.teal });
chip(rule, 1040, 640, 'big, slow or shared', { size: 28, fill: C.purpleLt, color: C.purple });
const meet = svg('g', {}, root);
svg('path', { d: 'M620 270 C 660 270, 670 300, 700 300', stroke: C.teal, 'stroke-width': 5, fill: 'none', 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, meet);

const clips = [{ name: 'On site, in seconds', end: 6.0 }, { name: 'In the cloud, overnight', end: 11.0 }, { name: 'Edge and cloud', end: 14.0 }];
function render(t) {
  reveal(L, E.p(t, 0.1, 0.5, E.out), 16);
  alarm.setAttribute('opacity', E.p(t, 1.0, 0.3) * (0.75 + 0.25 * Math.sin(t * 8)));
  attr(loop, { opacity: E.p(t, 1.6, 0.4), 'stroke-dashoffset': -t * 40 });
  reveal(boost, E.p(t, 2.6, 0.4, E.out), 8);
  hand.setAttribute('transform', `rotate(${E.p(t, 1.0, 2.0, E.lin) * 240})`);
  cut.setAttribute('opacity', E.p(t, 4.2, 0.4));
  reveal(R, E.p(t, 6.2, 0.6, E.out), 16);
  bars.forEach((b, i) => b.setAttribute('opacity', E.p(t, 7.2 + i * 0.08, 0.3)));
  reveal(topC, E.p(t, 9.2, 0.5, E.out), 8);
  reveal(rule, E.p(t, 11.4, 0.6, E.out), 10);
  attr(meet, { opacity: E.p(t, 12.4, 0.5), 'stroke-dashoffset': -t * 40 });
  gw.setAttribute('transform', `translate(440 160) ${t > 12.4 ? `translate(90 55) scale(${1 + 0.06 * Math.sin((t - 12.4) * 6) * (t < 13.6 ? 1 : 0)}) translate(-90 -55)` : ''}`);
}
Stage.scene({ clips, render });
