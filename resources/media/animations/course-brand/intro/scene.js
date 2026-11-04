// Course intro: the opening of every module video (one clip, plays automatically).
// The brand squares open into the three panels, the co-brand shows on the purple panel,
// the panels drop into the brand bar and the module title slide builds, with a building
// and its digital twin exchanging data. The last frame is the module title slide.

const NUM = arg('num', '01');
const TITLE = arg('title', 'Introduction & Context');
const PRESENTER = arg('presenter', 'Presenter name · Chalmers ACE');

// ---------------------------------------------------------------- text
$('num').firstElementChild.textContent = NUM;
$('course').firstElementChild.textContent = COURSE;
$('presenter').firstElementChild.textContent = PRESENTER;

// ---------------------------------------------------------------- logos
const panelLogos = svg('g', {}, $('logosPanel'));
// on the purple panel (0..1280), centred as a pair
const lc = logo(panelLogos, 'chalmers', 'dark', 170, 512, 56);
const ld = logo(panelLogos, 'dtcc', 'dark', 690, 482, 116);
// top right, as on the title slide
const tc = logo($('logosTop'), 'chalmers', 'light', 1330, 94, 30);
const td = logo($('logosTop'), 'dtcc', 'light', 1600, 76, 62);

const band = bands($('bands'));

const drawHero = twinHero($('hero'));

// ---------------------------------------------------------------- timeline
function render(t) {
  // 1 squares appear, 2 open into panels, 3 co-brand, 4 drop into the brand bar
  band.forEach((el, i) => {
    const a = E.p(t, 0.15 + i * 0.12, 0.45, E.out);
    const open = E.p(t, 0.95 + i * 0.06, 0.85);
    const drop = E.p(t, 3.15 + i * 0.05, 0.85);
    if (drop > 0) setBand(el, BAND.panels[i], BAND.bar[i], drop);
    else setBand(el, BAND.seed[i], BAND.panels[i], open);
    if (open === 0) el.setAttribute('y', BAND.seed[i][1] + (1 - a) * 24);
    el.setAttribute('opacity', a);
  });
  const co = E.p(t, 1.75, 0.5, E.out) * (1 - E.p(t, 2.95, 0.3));
  reveal(lc, co, 20); reveal(ld, E.p(t, 1.9, 0.5, E.out) * (1 - E.p(t, 2.95, 0.3)), 20);

  // title slide builds as the panels drop
  reveal($('num'), E.p(t, 3.7, 0.6, E.out), 40);
  const lines = wrap($('title').firstElementChild, TITLE, 1000, 108);
  $('course').firstElementChild.setAttribute('y', 470 + (lines - 1) * 108 + 92);
  reveal($('title'), E.p(t, 3.9, 0.7, E.out), 40);
  reveal($('course'), E.p(t, 4.2, 0.6, E.out), 20);
  reveal($('presenter'), E.p(t, 4.4, 0.6, E.out), 20);
  reveal(tc, E.p(t, 4.0, 0.6, E.out), 16); reveal(td, E.p(t, 4.1, 0.6, E.out), 16);

  drawHero(t - 3.9);
}

Stage.scene({ clips: [{ name: 'intro', end: 7.0 }], render });
