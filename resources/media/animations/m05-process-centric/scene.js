// M05 · Beyond the asset list — video 5.5 (recap of 5.1, then city scale), reused in the recap.
// Alex's asset list says every item is OK, yet Lab 3 is too hot whenever it's full. Model comfort as a
// process with a purpose and a performance measure, and the problem shows: AHU-2's schedule. Then the same pattern at city
// scale: every traffic asset is fine, the bus to campus is still late.
// Then (AEC canon) the 2035 refit: design, build and operate are processes too; inspecting the ducts before the ceiling
// closes hands the operations twin a checked as-built.
// Clips: 1 the asset list; 2 the process view; 3 the same pattern, city scale; 4 design, build, operate.

const root = $('root');

// ---------------------------------------------------------------- one case = an asset list + a process
function build(d) {
  const g = svg('g', {}, root);
  // the asset list
  const list = svg('g', {}, g);
  card(list, 460, 560);
  text(list, 30, 50, d.listTitle, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  d.assets.forEach((a, i) => {
    const y = 104 + i * 56;
    if (i) svg('line', { x1: 24, y1: y - 30, x2: 436, y2: y - 30, stroke: C.hair, 'stroke-width': 2 }, list);
    text(list, 30, y + 6, a, 't30i', { style: 'font-weight:600;font-size:26px' });
    ICON.check(svg('g', { transform: `translate(330 ${y - 2})` }, list), C.teal, 14);
    text(list, 354, y + 6, 'OK', 't24', { style: `font-weight:800;fill:${C.teal}` });
  });
  // the process
  const proc = svg('g', {}, g);
  card(proc, 1120, 430);
  text(proc, 36, 56, d.proc, 'pu', { style: 'font-size:34px;font-weight:800' });
  text(proc, 36, 98, 'purpose: ' + d.purpose, 't30i', { style: 'font-weight:600' });
  text(proc, 36, 136, 'performance: ' + d.perf, 't30i', { style: 'font-weight:600' });
  const steps = d.steps.map((col, ci) => {
    const x = 120 + ci * 250;
    const nodes = col.map((n, ri) => {
      const y = 200 + ri * 66 + (3 - col.length) * 33;
      const ng = svg('g', { transform: `translate(${x} ${y})` }, proc);
      const bad = d.bad === n;
      svg('rect', { x: -95, y: -24, width: 190, height: 48, rx: 12, fill: bad ? C.amberLt : C.surface, stroke: bad ? C.amber : C.hair, 'stroke-width': bad ? 4 : 2 }, ng);
      text(ng, 0, 8, n, 'mid', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
      return { x, y };
    });
    if (ci) svg('path', { d: `M${x - 145} 266 H${x - 108}`, stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, proc),
      svg('path', { d: `M${x - 120} 258 L${x - 106} 266 L${x - 120} 274`, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, proc);
    return nodes;
  });
  const meas = svg('g', { transform: 'translate(36 392)' }, proc);
  ICON.cross(svg('g', { transform: 'translate(16 -9)' }, meas), C.amber, 18);
  text(meas, 46, 0, d.now, 't30i', { style: 'font-weight:800' });
  return { g, list, proc, meas };
}

const A = build({
  listTitle: 'LAB 3 · ASSET LIST',
  assets: ['AHU-2', 'Sensor T-3', 'Lab 3', 'Booking system', 'Campus app', 'Supply air duct', 'Heating valve', 'BMS'],
  proc: 'ComfortProcess',
  purpose: 'full rooms stay comfortable',
  perf: 'under 24 °C while occupied',
  steps: [['Booking: 48'], ['Lab 3'], ['AHU-2', 'schedule', 'supply air'], ['occupants']],
  bad: 'schedule',
  now: 'now: 9 h over 24 °C this week; the schedule assumes half empty',
});
const B = build({
  listTitle: 'CITY · TRAFFIC ASSETS',
  assets: ['12 signals', '4 loop sensors', 'bus lane', '5 buses, route 6', 'campus stop', 'timetable feed', 'ticket gates', 'road sensors'],
  proc: 'CampusCommuteProcess',
  purpose: 'students reach campus on time',
  perf: 'route 6 under 2 min late',
  steps: [['depot'], ['route 6'], ['signals', 'bus lane', 'roadworks'], ['campus stop']],
  bad: 'roadworks',
  now: 'now: route 6 is 7 min late, so the process fails',
});
const ask = svg('g', {}, root);
alexSays(ask, ['Is Lab 3 OK when it’s full?'], { r: 36, w: 440 });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The asset list', end: 3.8 },
  { name: 'The process view', end: 9.0 },
  { name: 'Same pattern, city scale', end: 14.2 },
  { name: 'Design, build, operate', end: 20.4 },
];

// ---------------------------------------------------------------- 4 · the 2035 refit: design, build, operate
const AMB = '#C98A1E';
const PH = [
  ['DESIGN · 2033–34', 'design twin', ['Size the new wing’s exhaust', 'from 7 years of measured', 'loads, not rules of thumb'], 'design team'],
  ['BUILD · 2035', 'construction twin', ['Inspect the new ducts', 'before the ceiling closes'], 'contractor'],
  ['OPERATE · 2036 →', 'operations twin', ['Starts from an as-built', 'that’s already been checked'], 'Alex and Sam'],
];
const phases = PH.map(([tag, name, lines, who], i) => {
  const g = svg('g', {}, root);
  const box = card(g, 500, 400);
  svg('rect', { x: 0, y: 0, width: 500, height: 12, rx: 6, fill: [C.teal, AMB, C.purple][i] }, g);
  text(g, 32, 62, tag, 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${[C.teal, AMB, C.purple][i]}` });
  text(g, 32, 110, name, 't30i', { style: 'font-weight:800;font-size:34px' });
  lines.forEach((l, k) => text(g, 32, 170 + k * 40, l, 't30i', { style: 'font-size:27px' }));
  text(g, 32, 370, who, 't24', { style: 'font-style:italic' });
  return g;
});
const insp = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 436, height: 96, rx: 14, fill: C.amberLt, stroke: AMB, 'stroke-width': 2 }, insp);
text(insp, 20, 38, 'InspectionProcess', 't24', { style: `font-weight:800;fill:${AMB}` });
text(insp, 20, 74, 'open defects at ceiling close: 0', 't24', { style: `font-weight:700;fill:${C.ink}` });
const arrows = [0, 1].map(i => svg('path', { d: `M${560 + i * 580} 290 h40 m-14 -12 l14 12 l-14 12`, fill: 'none', stroke: C.muted, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, root));
const hand = svg('g', {}, root);
chip(hand, 1170, 530, 'handover: checked as-built', { size: 24, fill: C.purple, color: '#FFFFFF' });

function render(t) {
  const sw = E.p(t, 9.4, 0.8), sw2 = E.p(t, 14.4, 0.6);
  A.g.setAttribute('opacity', 1 - sw);
  B.g.setAttribute('opacity', sw * (1 - sw2));
  phases.forEach((g, i) => reveal(g, E.p(t, 14.9 + i * 1.3, 0.5, E.out), 14, `translate(${40 + i * 580} 90)`));
  arrows.forEach((a, i) => a.setAttribute('opacity', E.p(t, 15.7 + i * 1.3, 0.4)));
  reveal(insp, E.p(t, 16.9, 0.5, E.out), 8, 'translate(652 326)');
  reveal(hand, E.p(t, 18.4, 0.4, E.out), 6);
  reveal(A.list, E.p(t, 0.2, 0.5, E.out), 14, 'translate(40 40)');
  reveal(B.list, 1, 0, 'translate(40 40)');
  reveal(ask, E.p(t, 1.2, 0.5, E.out) * (1 - E.p(t, 4.0, 0.4)), 10, 'translate(620 120)');
  reveal(A.proc, E.p(t, 4.2, 0.6, E.out), 16, 'translate(580 40)');
  reveal(A.meas, E.p(t, 6.8, 0.5, E.out), 8, 'translate(36 392)');
  reveal(B.proc, 1, 0, 'translate(580 40)');
  reveal(B.meas, E.p(t, 11.6, 0.5, E.out), 8, 'translate(36 392)');
  [A, B].forEach(c => c.g.setAttribute('transform', ''));
  rule.setAttribute('opacity', E.p(t, 7.6, 0.5));
  ruleT.textContent = t < 9.8 ? 'Every asset is OK. The process isn’t. Model what the assets are for.' : t < 14.6 ? 'Same pattern: assets fine, purpose missed.' : 'Model design, build and operate, and the asset twin comes with them.';
}
const rule = svg('g', { transform: 'translate(40 652)' }, root);
const ruleT = text(rule, 0, 0, '', 't30i pu', { style: 'font-weight:700' });

Stage.scene({ clips, render });
