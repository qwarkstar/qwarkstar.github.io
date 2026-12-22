# Design System

One stylesheet, `style.css`, covers the portfolio (`/`), R·iving (`/justahead/`) and TrashScan (`/trashscan/`). There is no JavaScript file. Each site changes a few color variables with a class on `<body>`.

When `style.css` changes, raise the number in `style.css?v=2` on all five pages. Browsers keep the old file for a while, and a new page with an old stylesheet looks broken.

## Direction

| Site | Character | Accent | Main visual |
|---|---|---|---|
| Portfolio (no class) | Quiet, quick to scan | Blue `#8ab8ff` | Map of Boston's subway with Northeastern marked |
| R·iving (`.riving`) | A night train: drowsy, dependable, a little warm | Amber `#ffcb84`, from the app icon | A train riding into an alarm circle at Back Bay |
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

The accent belongs to the main visual, step numbers and focus rings. The main button is off-white. The phone mockup uses the app's own dark colors, not the site's.

## Type

Manrope at 400 to 600 for everything. JetBrains Mono only for figures and code. Sentence case everywhere: no uppercase labels and no section numbers.

## Spacing and layout

- Multiples of 4px. Sections have 104px above and below, 72px on phones.
- Content is 1088px wide at most, policy and support pages 760px.
- Lists of facts use `.rows` (label left, detail right) instead of grids of cards.
- Breakpoints: 1023px (one column) and 767px (phone menu).

## Motion

One animation on the whole site: the R·iving train reaches its stop once and the alarm card appears. Everything else is a 160ms hover. `prefers-reduced-motion` turns all of it off.

## Accessibility

Text contrast is at least 4.5:1. Focus rings are always visible. The phone menu is a native popover and the questions are native `<details>`, so both work with a keyboard.

## Station maps

The maps are SVG drawn from Citylines.co station positions, which are under the ODbL. Keep a Citylines.co and ODbL credit on any page that shows one.

## Avoid

Glows, grain, grid backgrounds, scrolling text strips, scroll effects, pulsing badges, gradient text, made-up numbers, and em dashes.
