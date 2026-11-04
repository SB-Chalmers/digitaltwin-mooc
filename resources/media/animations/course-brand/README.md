# Course intro and outro

Animated intro and outro for every module video, in the same style as the slide animations
(palette C5, Inter, frame-exact render). Unlike the slide animations, these fill the **whole
slide (1920 × 1080)**, so they have their own `render.js`.

```
course-brand/
  brand.js        palette, the three brand blocks (same geometry as build_deck.brand_bar), logos, text wrap
  modules.json    module numbers and titles (from SYLLABUS.md)
  hero.js         the building and its digital twin (used by intro/ and twin-hero/)
  intro/          squares → panels → co-brand → brand bar → module title slide with a building and its twin
  twin-hero/      just the building and twin, cropped to HERO_BOX: a build clip and a seamless loop clip
  outro/          next up → panels with "Thank you for watching" → squares above the co-brand
  render.js       renders one module or all of them
  render/         intro-mNN.mp4, outro-mNN.mp4 (+ end-frame .png)
```

Preview in a browser: open `intro/index.html` (or add `?num=04&title=…`, and `?next=02&nextTitle=…` for the outro).

```bash
cd resources/media/animations
node course-brand/render.js intro --module 01 --stills   # or --module all
node course-brand/render.js outro --module all --stills
```

Output is 30 fps at 2× (3840 × 2160). Intro 7.0 s, outro 7.5 s. Each clip is meant to fill a
slide and play automatically; the last frame holds. The intro's last frame matches the
module title slide, so the deck can cut straight to the learning objectives.

## How the decks use it (hybrid)

The decks keep the PowerPoint-native Morph intro and outro, so titles stay editable. Only
the building and twin is video, in two clips: `render/twin-hero-build.mp4` plays once with
the title, then `render/twin-hero-loop.mp4` (the data flowing both ways, 4 s) takes over on
top and loops until the slide ends. `build_deck.intro()` stacks both at `HERO_BOX`.
Re-render them after changing `hero.js`:

```bash
node course-brand/render.js twin-hero --module none --stills
```

The full `intro-mNN.mp4` and `outro-mNN.mp4` clips are an all-video alternative; the decks don't use them.
The outro shows no licence line.
