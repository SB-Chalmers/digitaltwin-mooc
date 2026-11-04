// The building and its twin on their own, cropped to HERO_BOX, for the PowerPoint intro.
// Two clips: 'build' plays once, then 'loop' (two laps of the data flow, 4 s) repeats
// seamlessly. build_deck.intro() stacks both at HERO_BOX on the module title slide.
// White background, so they sit on the slide without an edge.

$('stage').setAttribute('viewBox', HERO_BOX.join(' '));
window.__size = HERO_BOX.slice(2);
const drawHero = twinHero($('hero'));

Stage.scene({ clips: [{ name: 'build', end: 3.6 }, { name: 'loop', end: 7.6, loop: true }], render: drawHero });
