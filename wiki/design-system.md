# Design system

The 2027-01-01 rebuild, from the owner's brief. It replaces the Runway-style light design; that page is in git history
(before `f7e0b3a`). Implemented as Tailwind v4 `@theme` tokens and utilities in `app/globals.css`.

## The idea
The company is monochrome with violet buttons. **Colour belongs to the work** (the products' interfaces, Studio pictures and films) and **gold
belongs to the voice orb**. Cosmonus violet is for buttons and selected things only.

## Tokens
- `bg #080808` · `bg-2 #111111` · `surface #181818` · `fg #F5F5F5` · `dim #A1A1AA` · `line #292929` · `silver #C9CCD2`.
- `edge #6B6B72`: borders of things you can press or type in (3:1 on `bg`, which `line` is not).
- All of Tailwind's own colours are switched off, so a stray `bg-blue-500` produces nothing.
- One typeface, Host Grotesk. Sizes: `t-display`, `t-h1`, `t-h2`, `t-h3`, `t-lead`, `t-body`, `t-small`. Weight stays at 400–500.
- `metal`: a white-to-silver fall, on page titles only.
- Layout: `shell` (1560px, fluid gutter), `grid12` (12 columns from 1024px), `sec` / `sec-t` (section spacing). The owner has
  twice asked for less content and less empty space: keep `sec` at its present size or smaller.
- Media is square-cornered (0–4px). Buttons are pills.

## Dark and light (owner, 2027-01-01: "add a light variation too")
- Dark is what everybody starts on. The sun/moon button (header; on phones inside the menu; words in the footer) sets `data-theme="light"` on `<html>`, kept in the browser only (`lib/theme.ts`). A script in `<body>` sets it before the first paint, and owns the `theme-color` tag: do not put `themeColor` back in `viewport`.
- Every colour is a token with two values in `globals.css`. Never write a hex in a component: it will be wrong in one of the two.
- `on-dark` keeps a block dark in both looks. Use it wherever words sit on a film or photograph, and on the assistant.
- `turn` inverts a canvas or a dark map in light. Scenes become ink on paper, so a new scene needs no second version; look at it in both.
- `.sx` and `.hx` go back to the apps' own light colours. Grounds: `bg-stayonmap`, `bg-happenous`. City dots: `--dot-*`.

- Anything solid in a scene (`craft.ts`) must be drawn pre-inverted in light, because `turn` inverts the whole canvas.
- Spacecraft on the home page must read as peaceful: no finned rocket flying level, no sharp nose with twin tails.

## Alignment (owner, 2027-01-01: "in many pages there is no alignment")
From 1024px everything starts on one of three lines: columns 1, 5 and 9 of `grid12`. Header, footer, headings, lists and pictures
all use them, and one gutter (`--gut`).
- `Head`: title across 8 columns, lead or link in the last 4. `Side`: title in the first 4 (`t-side`), content in the other 8.
- `thirds` for three of anything; `pairs` for two columns, which land on lines 5 and 9 inside `Side`.
- Spans are 4, 8 or 12. Do not use 5, 6 or 7, or `col-start`. Exceptions: the two large product tiles on `/product` are halves, and
  the Studio reel scrolls sideways.

## Buttons (owner, 2027-01-01)
- `primary`: Cosmonus violet `#635BFF`, white text (4.7:1). Also the chosen filter or topic, slider fill, the live dot and the voice button.
- Buttons that open a product wear its colour, read from the live sites: StayOnMap `#0D8A5F`, Happenous `#FC4C02`. `ButtonLink` picks
  this from the address, so nothing to remember.
- Every button is 16px, weight 500, no letter-spacing (`.btn`). The owner found the earlier 19px bold labels "broken". Known cost: white on
  the orange is 3.3:1 and on the green 4.3:1, under WCAG AA's 4.5:1 for text this size.
- `secondary`: outline. Links stay white and underlined.

## Studio pages (owner, 2027-01-01: "more visually appealing")
- The work opens every page and runs edge to edge; words sit on it or beside it. `/studio` opens on `studio/showreel.mp4`, cut from our own
  pieces only. Photography opens on the fire photograph, Animation takes one film apart shot by shot, Content shows its month as a calendar.
- Never use `video/sport-cycling-offroad.mp4` or `video/product-film.mp4` (other companies' cans), or `animation/banner.mp4` and
  `animation/card-explainer.mp4` (watermarked).

## Happenous header and strip (owner brief, 2027-01-01)
- It is a social network that starts with an activity, and must not read as a sports app: no running pictures, no generic sport. Header: friends at a card game (`people/board-games.jpg`) fading out of the black page, no coloured slab, with the whole real app over the person whose back is turned. It replaced the beach shack, whose pale sky and shop sign fought the headline (owner: "doesn't look nice").
- Under it, `CityStrip`: orange, white type and icons, moving left to right, with a stop button; under reduced motion it is a still row that scrolls by hand.

## No white panels (owner, 2027-01-01)
No section, card or panel sits on a white or pale ground. The StayOnMap and Happenous drawings are dark versions made for this site;
their colours are tokens at the top of `stayonmap.css` and `happenous.css`, with the neutral scale reversed: low numbers are surfaces, high numbers are text. Map pins are the app's own hues, one step deeper, so white type on them is readable.
Two exceptions: a real app screen inside `Device` keeps the app's own colours, and the Happenous launch film on `/studio/content` is shown as published.

## Show the real product (owner brief, 2027-01-01; replaces "no photographs on product pages")
- Order of preference: our own photographs, real app screens, our films, Studio work, then licensed photographs. Never generated people or places shown as real. Licences are in `media-brief.md`.
- `components/ui/Device.tsx` holds one real screen (975 × 2110, `public/media/app`). `ScreenTour` walks through several beside their steps, once, and stops for good when touched.
- Every map is Chennai from OpenStreetMap (`public/media/maps`), and every one carries "© OpenStreetMap contributors". Homes on it are examples and say so.
- `LiveMap` (StayOnMap hero): drag, choose a pin, choose what to show. Stations, groceries, hospitals and schools are real (`components/stayonmap/places.ts`); the card's distances are worked out from them.
- `CityMap`: small dots at the cities' real coordinates (`content/cities.ts`) on `public/media/maps/india.webp`: coast, rivers, roads and towns from Natural Earth (public domain). It draws no borders on purpose. Pointing at a state or a dot lights it.
- The products are never compared with each other. Each has its own ground, colour and picture: StayOnMap a map and green, Happenous people and orange.

## Avoid
Uppercase labels above headings, one coloured word in a headline, "→" on links, rows of identical rounded cards, glass, gradients
in colour.

## Motion (owner, 2027-01-01: a motion system for the whole site)
Motion answers a person, explains something, or carries the eye. CSS plus one small script; no animation library.
- Timings: micro 160ms, hover 240ms, reveal 560–600ms, page 380ms. `--ease-out`, and `--spring` for things that settle. Only transform,
  opacity and clip-path move. Nothing runs under reduced motion, and nothing that starts by itself lasts over five seconds without a stop.
- `components/site/Motion.tsx`: page fade, `data-reveal` (rise, `list`, `words`, `image`, `play`) and the lean and light on `.btn`. Only
  what is below the screen is held back, so pages are whole without script. `Head`, `Side`, `Rows`, `Steps`, `Picture` already carry it.
- Header: a line slides under the section you are in; the panel unrolls; the phone menu's rows follow one another.
- `drift` on `Picture`: slow parallax, large pictures only. `.zoom`: pictures you can choose between.
- `FocusPull` (Photography's last section): a photograph that locks into focus on arrival and follows the mouse.
- Demonstrations: `LiveMap` (pins that open), `PhoneDemo` (three steps, three screens), `Decide` (rule, model or person), `Flow` (connected
  parts), `People` (five sentences that draw themselves, on Careers), film previews on hover in `Screening`.
- The orb always sits on pure black (`bg-black`): card, corner button, panel and picture (owner, 2027-01-01).
- Orb: answers the microphone and the voice band by band, flows between states, and opens a little under the pointer.
- **Every page ends in its own scene of light** (owner, 2027-01-01), through `<Closing scene="…">`. Home is `saturn`; StayOnMap `homes`, Happenous `meet`, Products `both`,
  Solutions `tower`, Design `form`, Development `code`, Intelligence `network`, Studio `lens`, Animation `zoetrope`, Content `rhythm`, About `terrain`,
  Careers `people`, Research `galaxy`, Blog `ocean`; research areas are mapped in `AreaPage.tsx`. Photography keeps its camera portrait. Contact opens with `signal`, beside the headline; nothing moves behind its form.
- **No dotted drawings of people or things** (owner, 2027-01-01, three times: "clumsy"). No walkers, riders, pins or browser windows made of points. A scene shows what its page is about by how it
  moves, in threads and clouds packed close enough to read as one: `flow.ts`, with `fine: true` (no twinkle, soft focus by depth, phones draw every second point).
  `homes` is `streets.ts`: Chennai's real streets from OpenStreetMap, so its page carries the credit (`credit` on `Closing`). `both` and `homes` and `meet` wear the products' own colours; the company's scenes stay white.
  `engine.ts` draws; `globe.ts`, `scenes.ts`, `flow.ts` and `streets.ts` say what; `figures.ts` has only the zoetrope's runner.
- Home opens on `globe.ts`, Earth at night from Natural Earth (`public/media/maps/earth.png`; land and towns, no borders, one pulse at Chennai), and ends further out, on `saturn` in `flow.ts` (real ring proportions). The two are different on purpose (owner, 2027-01-01). Pauses off screen, has a pause button, drops points
  if frames run long, still under reduced motion, and a photograph where WebGL2 is missing.
- `.arrive` (large media opens as it enters) and `.read` (a statement brightens as you read) are scroll-driven CSS, no script.
- `Film` plays only while visible, with a pause button, and never by itself under reduced motion or Save-Data.

## Pieces
`components/ui/`: `Button` (`ButtonLink`, `SmartLink`), `Picture`, `Film`, `Article`, `Blocks` (`Head`, `PageTitle`, `Rows`, `Steps`,
`Read`, `Faq`, `Closing`, `TextLink`). `mono` on a picture makes it greyscale: use it for the company's own pictures, never for
products or Studio work.

## Header
Each label links to its overview; its panel opens on hover or from the small button beside it. Escape, leaving, or a new page
closes it. Below 1024px the menu is a full-screen `<dialog>`.

## Fields and cropped pictures
- Form boxes hold their label and a short example inside one box (`.field`). What is needed has a star, and one line above the form explains it.
- A wide picture cropped into a tall box must ask for its width as shown before cropping (`shape` in `Gallery`, `vh` in `sizes`), or it loads too small and looks soft.
