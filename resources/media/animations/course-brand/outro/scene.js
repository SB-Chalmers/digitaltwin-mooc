// Course outro: the end of every module video (one clip, plays automatically).
// "Next up" names the next module, the brand bar rises into the three panels to thank the
// viewer, then folds back into the three squares above the co-brand. The last frame holds.

const NEXT = new URLSearchParams(location.search).has('next') ? new URLSearchParams(location.search).get('next') : '02';
const NEXT_TITLE = arg('nextTitle', 'Understanding Digital Twin Concepts');

$('bignum').firstElementChild.textContent = NEXT;
$('eyebrow').firstElementChild.textContent = arg('eyebrow', 'NEXT UP');
const band = bands($('bands'));
const lc = logo($('logos'), 'chalmers', 'light', 503, 652, 52);
const ld = logo($('logos'), 'dtcc', 'light', 1020, 622, 112);

function render(t) {
  // 1 next up
  const out1 = 1 - E.p(t, 2.6, 0.3);
  reveal($('eyebrow'), E.p(t, 0.15, 0.6, E.out) * out1, 20);
  wrap($('next').firstElementChild, NEXT_TITLE, 1100, 108);
  reveal($('next'), E.p(t, 0.3, 0.7, E.out) * out1, 40);
  reveal($('bignum'), E.p(t, 0.2, 0.9, E.out) * out1, 60);

  // 2 the bar rises into the panels, 3 thank you, 4 the panels fold into the squares
  band.forEach((el, i) => {
    const rise = E.p(t, 2.7 + i * 0.05, 0.85);
    const fold = E.p(t, 5.0 + (2 - i) * 0.05, 0.85);
    if (fold > 0) setBand(el, BAND.panels[i], BAND.seed[i], fold);
    else setBand(el, BAND.bar[i], BAND.panels[i], rise);
  });
  const out3 = 1 - E.p(t, 4.85, 0.3);
  const lines = wrap($('thanks').firstElementChild, 'Thank you for watching', 1120, 120);
  $('thanksSub').firstElementChild.setAttribute('y', 470 + (lines - 1) * 120 + 96);
  reveal($('thanks'), E.p(t, 3.3, 0.7, E.out) * out3, 40);
  reveal($('thanksSub'), E.p(t, 3.55, 0.6, E.out) * out3, 20);

  // 5 co-brand
  reveal(lc, E.p(t, 5.8, 0.6, E.out), 20);
  reveal(ld, E.p(t, 5.95, 0.6, E.out), 20);
}

Stage.scene({ clips: [{ name: 'outro', end: 7.5 }], render });
