# Design System

One stylesheet, `style.css`, covers the portfolio (`/`), R·iving (`/justahead/`) and TrashScan (`/trashscan/`). Motion is in `motion.js`, which uses GSAP 3.15.1 from the `gsap` folder, so no outside company is contacted. The policy and support pages don't load it. Each site changes a few color variables with a class on `<body>`.

When `style.css` changes, raise the number in `style.css?v=4` on all five pages. Browsers keep the old file for a while, and a new page with an old stylesheet looks broken.

## Direction

| Site | Character | Accent | Main visual |
|---|---|---|---|
| Portfolio (no class) | Quiet, quick to scan | Blue `#8ab8ff` | Map of Boston's subway with Northeastern marked |
| R·iving (`.riving`) | A night train: drowsy, dependable, calm | Pale blue `#cbe0f7` and bell blue `#2b72cc`, from the app icon | A train riding into an alarm circle at Back Bay |
| TrashScan (`.trash`) | Practical, on the workbench | Green `#4cc38a` | An example run of sensor reads |

The theme is dark. A light theme is not planned.

## Color

| Variable | Default | R·iving | Use |
|---|---|---|---|
| `--bg` | `#0b0d14` | `#0a0f1c` | Page |
| `--card` | `#11141c` | `#111829` | Cards |
| `--raised` | `#1a1e28` | `#1a2338` | Buttons, card visuals |
| `--text` | `#eef0f5` | same | Headings, main button |
| `--soft` | `#a9afbd` | same | Body text |
| `--muted` | `#858c9d` | same | Small notes |
| `--line` | text at 10% | same | Dividers |
| `--bell` | none | `#2b72cc` | Alarm circle and Dismiss button, with white text |

The accent belongs to the main visual, step numbers and focus rings. On R·iving, `--bell` is too dark for text on the page, so use it only as a fill. The main button is off-white. The phone mockup uses the app's own dark colors, not the site's.

## Type

Manrope at 400 to 600 for everything. JetBrains Mono only for figures and code. Sentence case everywhere: no uppercase labels and no section numbers.

## Spacing and layout

- Multiples of 4px. Sections have 104px above and below, 72px on phones.
- Content is 1088px wide at most, policy and support pages 760px.
- Lists of facts use `.rows` (label left, detail right) instead of grids of cards.
- Breakpoints: 1023px (one column) and 767px (phone menu).

## Motion

Each motion shows something about the project:

- Portfolio: the subway map draws itself, then one train runs on each line. Pointing at the map runs them again.
- R·iving: the train reaches its stop and the alarm card appears. Further down, the alarm in the app screen switches on and the station counts count up.
- TrashScan: the sensor reads arrive one at a time.
- Step lists: a line fills down the list as you scroll.
- Headings and rows rise a little the first time you reach them.

Nothing loops, scrolling is never taken over, and every page is complete without JavaScript. `prefers-reduced-motion` turns all of it off. When `motion.js` changes, raise the number in `motion.js?v=2`.

## Accessibility

Text contrast is at least 4.5:1. Focus rings are always visible. The phone menu is a native popover and the questions are native `<details>`, so both work with a keyboard.

## Station maps

The maps are SVG drawn from Citylines.co station positions, which are under the ODbL. Keep a Citylines.co and ODbL credit at the bottom of any page that shows one.

## Avoid

Glows, grain, grid backgrounds, scrolling text strips, pinned or slowed scrolling, pulsing badges, gradient text, made-up numbers, and em dashes.
