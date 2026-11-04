// Shared pieces for the course intro and outro (full slide, 1920 × 1080).
// The module number and titles come from the URL: ?num=01&title=…&next=02&nextTitle=…
// so one scene renders every module. Defaults are Module 1.

const C = {
  ink: '#1C1B33', muted: '#5D5C72', surface: '#F5F4FA', hair: '#DDDBEA',
  purple: '#4E479D', teal: '#237F7C', amber: '#E0A12E', white: '#FFFFFF',
  pTop: '#8F89D0', pLeft: '#5F58B0', pRight: '#4E479D',
};
const COURSE = 'Digital Twins in Architecture, Engineering & Construction';
const Q = new URLSearchParams(location.search);
const arg = (k, d) => Q.get(k) || d;

// The three brand blocks, in the same states as the PowerPoint template (build_deck.brand_bar)
const BAND = {
  seed: [[860, 515, 50, 50], [935, 515, 50, 50], [1010, 515, 50, 50]],
  panels: [[0, 0, 1280, 1080], [1280, 0, 320, 1080], [1600, 0, 320, 1080]],
  bar: [[0, 1064, 1280, 16], [1280, 1064, 320, 16], [1600, 1064, 320, 16]],
};
function bands(parent) {
  return [C.purple, C.teal, C.amber].map(fill => svg('rect', { fill }, parent));
}
// move band i from state a to b by k (0..1)
function setBand(el, a, b, k) {
  const [x, y, w, h] = a.map((v, j) => E.lerp(v, b[j], k));
  attr(el, { x, y, width: w, height: h });
}

// Logos keep their aspect from the PNGs in resources/media/logo
const LOGO = {
  chalmers: { ratio: 7256 / 951, light: 'chalmers_purple.png', dark: 'chalmers_white.png' },
  dtcc: { ratio: 3589 / 922, light: 'dtcc_on-light.png', dark: 'dtcc_on-dark.png' },
};
function logo(parent, name, variant, x, y, h) {
  const L = LOGO[name];
  const outer = svg('g', {}, parent);
  const g = svg('g', {}, outer);
  svg('image', { href: `../../../logo/${L[variant]}`, x, y, height: h, width: h * L.ratio }, g);
  return g;
}

// Word-wrap a <text> into lines no wider than max (px); returns the number of lines
function wrap(el, str, max, lh) {
  el.replaceChildren();
  const x = el.getAttribute('x');
  let line = svg('tspan', { x, dy: 0 }, el), n = 1;
  for (const w of str.split(' ')) {
    const prev = line.textContent;
    line.textContent = prev ? prev + ' ' + w : w;
    if (prev && line.getComputedTextLength() > max) {
      line.textContent = prev;
      line = svg('tspan', { x, dy: lh }, el);
      line.textContent = w;
      n++;
    }
  }
  return n;
}
