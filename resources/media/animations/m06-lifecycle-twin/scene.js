// M06 · Where a twin starts — cutaway over Steve Brown's interview, clip 2 (source 00:02:40.4–00:03:10).
// Steve: a twin is a digital representation of reality, and reality starts long before the building: design,
// build, operate and maintain, then change or decommission. "Digital twins often start at the end, which is the
// wrong place." Shown on the campus's new wing (course canon: design 2033–34, build 2035, handover end 2035).
// One clip, timed to his words: design 0 s, build 7.5 s, operate 13.3 s, change 19.1 s, "start at the end" 22.5 s,
// "should start at the beginning" 25.2 s.

const root = $('root');
const S = 46, I = Iso(S);

// ---------------------------------------------------------------- title
const title = text(root, 40, 70, 'Where does a twin start?', 'pu', { style: 'font-size:44px;font-weight:800' });

// ---------------------------------------------------------------- the new wing and its twin
const BX = 560, BY = 185, TX = 1080;
const wing = svg('g', { transform: `translate(${BX} ${BY})` }, root);
const sketch = svg('g', {}, wing);            // the design model: an outline only
const sk = I.box(sketch, 0, 0, 3.2, 2.2, 2.2, [C.purpleLt, C.purpleLt, C.purpleLt]);
sketch.querySelectorAll('polygon').forEach(p => attr(p, { stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '10 8', 'fill-opacity': 0.5 }));
const built = I.box(wing, 0, 0, 3.2, 2.2, 2.2, C.grey, { windows: 0.6 });
const refit = I.box(wing, 3.2, 0.5, 1.4, 1.6, 1.5, C.grey, { windows: 0.6 });
const wingLbl = text(root, BX + 40, BY + 200, '', 'mid t30i', { style: 'font-weight:700' });

const twinG = svg('g', { transform: `translate(${TX} ${BY})` }, root);
const twinBox = I.box(twinG, 0, 0, 3.2, 2.2, 2.2, C.purp);
const twinRefit = I.box(twinG, 3.2, 0.5, 1.4, 1.6, 1.5, C.purp);
const twinLbl = text(root, TX + 40, BY + 200, 'its twin', 'mid t30i', { style: 'font-weight:700' });
const flow = packets(root, 3, C.teal);
const FP = [[BX + 170, BY - 20], [BX + 300, BY - 90], [TX - 160, BY - 90], [TX - 70, BY - 20]];

// ---------------------------------------------------------------- the lifecycle
const TY = 470;
const PH = [
  { name: 'Design', yrs: '2033–34', a: 120, b: 480, t: 0.2, cap: 'design model' },
  { name: 'Build', yrs: '2035', a: 480, b: 760, t: 7.5, cap: 'under construction' },
  { name: 'Operate', yrs: '2036 →', a: 760, b: 1330, t: 13.3, cap: 'in use, maintained' },
  { name: 'Change', yrs: 'later', a: 1330, b: 1640, t: 19.1, cap: 'refit, then decommission' },
];
PH.forEach(p => {
  p.g = svg('g', {}, root);
  p.bar = svg('rect', { x: p.a + 6, y: TY - 7, width: p.b - p.a - 12, height: 14, rx: 7, fill: C.hair }, p.g);
  p.lbl = text(p.g, (p.a + p.b) / 2, TY - 26, p.name, 'mid t30i', { style: 'font-weight:800' });
  text(p.g, (p.a + p.b) / 2, TY + 44, p.yrs, 'mid t24');
});

// ---------------------------------------------------------------- where the twin starts
const RY = 586;
const rowLbl = text(root, 120, RY - 12, 'THE TWIN', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const late = svg('g', {}, root);
svg('rect', { x: 760, y: RY, width: 880, height: 52, rx: 26, fill: C.amberLt, stroke: C.amber, 'stroke-width': 3 }, late);
text(late, 800, RY + 35, 'where twins often start: the end', 't30i', { style: 'font-weight:700;font-size:26px' });
const cross = svg('g', {}, root);
ICON.cross(cross, C.amber, 26);
const early = svg('rect', { y: RY, height: 52, rx: 26, fill: C.purple }, root);
const earlyT = text(root, 160, RY + 35, 'where it should start: the design', 'wh', { style: 'font-weight:700;font-size:26px' });

// ---------------------------------------------------------------- render
const clips = [{ name: 'Where a twin starts', end: 30.0 }];

function render(t) {
  title.setAttribute('opacity', E.p(t, 0, 0.5));
  const ph = t < PH[1].t ? 0 : t < PH[2].t ? 1 : t < PH[3].t ? 2 : 3;
  PH.forEach((p, i) => {
    p.g.setAttribute('opacity', E.p(t, p.t, 0.5));
    attr(p.bar, { fill: i === ph && t < 22.3 ? C.purple : i < ph ? C.purpleLt : C.hair });
    p.lbl.setAttribute('class', 'mid t30i' + (i === ph && t < 22.3 ? ' pu' : ''));
  });

  // the wing: drawn, built, used, changed
  sketch.setAttribute('opacity', E.p(t, 0.6, 0.6) * (1 - E.p(t, 9.6, 0.8)));
  setGrow(built, E.p(t, 7.8, 2.4, E.inOut));
  setGrow(refit, E.p(t, 19.4, 1.2, E.out));
  wingLbl.textContent = 'the new wing: ' + PH[ph].cap;
  wingLbl.setAttribute('opacity', E.p(t, 0.8, 0.5));

  // the twin arrives only when it's in use; live data from then on
  const tw = E.p(t, 13.6, 0.8, E.out);
  twinG.setAttribute('opacity', tw);
  setGrow(twinBox, tw);
  setGrow(twinRefit, E.p(t, 20.0, 1.0, E.out));
  twinLbl.setAttribute('opacity', tw);
  if (t > 14.2) flowPackets(flow, (t - 14.2) % 1.8, 0, k => cubicAt(FP, k), { gap: 0.5, dur: 1.0, rotate: false });
  else flow.forEach(p => p.setAttribute('opacity', 0));

  // "often start at the end, which is the wrong place" ... "should start at the beginning"
  rowLbl.setAttribute('opacity', E.p(t, 22.5, 0.4));
  reveal(late, E.p(t, 22.6, 0.5, E.out) * (1 - 0.55 * E.p(t, 25.0, 0.5) - 0.45 * E.p(t, 27.4, 0.6)), 10);
  pop(cross, E.p(t, 24.0, 0.4, E.back) * (1 - E.p(t, 27.4, 0.4)), 0, 0, `translate(1600 ${RY + 26})`);
  const k = E.p(t, 25.2, 1.6, E.inOut);
  attr(early, { x: E.lerp(760, 120, k), width: E.lerp(0, 640, k) + 52 * (k > 0 ? 1 : 0), opacity: k > 0 ? 1 : 0 });
  earlyT.setAttribute('opacity', E.p(t, 26.6, 0.5));
  // and the twin row then runs the whole life
  if (t > 27.4) attr(early, { width: E.lerp(692, 1520, E.p(t, 27.4, 1.2, E.inOut)) });
}

Stage.scene({ clips, render });
