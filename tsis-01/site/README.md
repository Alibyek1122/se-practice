# ALIBYEK — BEYOND THE CODE

A trilingual (Kazakh · Russian · English) single-page portfolio for **Alibyek Molshylykh**, an Information Systems student at KBTU.

## The idea: «Түндік» — one night under the shanyrak

The whole page is one night spent lying inside a yurt and looking up.

1. **Opening.** You are on the floor of the yurt. Above you is the **shanyrak**, the yurt’s wooden crown, drawn in real 3D perspective on a `<canvas>`. Its poles (*уық*) run down toward you and its crossing arches (*күлдіреуіш*) bulge into the sky. The felt flap that covers the crown (*түндік*) swings open, the poles grow outward from the crown, and the name decodes through Kazakh, Cyrillic and Latin glyphs. The intro takes about 1.7 seconds and never blocks the page.
2. **Rising.** As you scroll through *About*, the camera rises through the crown. The ring grows, spins and passes around you, the felt dome falls away, and open sky fills the screen.
3. **The sky.** In *Learning*, the technical skills appear as a **constellation** built from the translated skill lists. A skill that belongs to several groups (Python) becomes a bridge star between them. Hover a skill group to light up its stars.
4. **The work.** Each project is presented as a living diagram: a forecast line drawing past its history, a ledger being checked row by row, a *қошқар мүйіз* (ram’s horn) ornament drawing itself.
5. **Dawn.** From *Goals* onward, the horizon warms and a 32-ray sun (as on the flag of Kazakhstan) rises behind the contact section. The night ends where the next project begins.

The cursor is a lamp. It casts a warm light that follows the pointer, lights the side of the wooden crown it faces, tilts the sky, lifts the letters of the name and puts a spotlight inside cards. Small moments carry meaning: switching language sends a ripple through the crown, and a successful search sends a shooting star across the sky.

## Scope

| Section    | Anchor       | Content                                                    |
|------------|--------------|------------------------------------------------------------|
| Home       | `#home`      | Cinematic opening under the 3D shanyrak                     |
| About Me   | `#about`     | Background, scroll-lit statement, camera rises through crown |
| Learning   | `#learning`  | Education (KBTU), learning portfolio, skills constellation |
| Projects   | `#projects`  | Local search + three academic projects (individual/team)   |
| Interests  | `#interests` | Interests derived from the projects                        |
| Goals      | `#goals`     | Professional aspirations on the horizon line               |
| Contact    | `#contact`   | GitHub profile + privacy statement, at dawn                |

## Stack

Semantic HTML5, CSS3 and vanilla JavaScript only. Canvas 2D and native SVG are used for the visuals. No frameworks, build step, backend, database, analytics, cookies, external fonts, images or animation libraries.

```
index.html        Layout and default (Kazakh) content, inline SVG emblems
css/styles.css    All styles and CSS animations
js/locales.js     Every translated string (kk, ru, en) + metadata
js/app.js         i18n, navigation, search, canvas sky, constellation, pointer effects
README.md
AGENTS.md
```

## Commands

There is no build. To preview locally, serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk also works.

### Deploying to InfinityFree

1. Open the InfinityFree File Manager (or connect via FTP).
2. Upload `index.html`, `css/` and `js/` into `htdocs/`.
3. Visit your domain. No further configuration is needed.

## Features

- **Language switching**: Kazakh (default), Russian and English. The selection is stored in `localStorage` (falls back to memory if storage is blocked). Switching keeps the current section in view and leaves the search input untouched. `<html lang>`, page title, meta description and the constellation labels update too.
- **Project search**: local, plain-text matching across all three languages (title, summary, role, contribution, tags, type). Rejects empty queries and queries over 80 characters with translated messages. "Clear" (or `Esc` in the field) restores all projects.
- **Accessibility**: skip link, landmarks, visible focus, `aria-current` on the active nav link, `aria-expanded` disclosures, an `inert` background while the mobile menu is open, `Esc` to close the menu, live region for search results. All visuals (canvas, constellation, emblems) are `aria-hidden`; their information also exists as real text.
- **Reduced motion**: with `prefers-reduced-motion: reduce`, the sky is drawn once as a still image, and every intro, scramble, tilt, scroll effect, reveal and SVG animation is disabled. All content is visible immediately.
- **Performance**:
  - One canvas, redrawn only while something is changing (intro, scroll, pointer, pulse). It goes idle when the scene settles and pauses when the tab is hidden.
  - On phones and touch devices (`max-width: 50rem` or `hover: none`), the canvas uses a lower pixel ratio, fewer poles, stars and segments, no twinkle loop and no pointer effects.
  - Scroll and pointer handlers are passive and `requestAnimationFrame`-throttled.
  - No external requests and system fonts only. DOM animations use `transform`, `opacity`, `clip-path` and SVG stroke offsets.

## Content to confirm with the author

- **Product Demand Forecasting** is labelled a **team project**. Alibyek’s primary role is **backend development** (the FastAPI service that serves the forecasts). The texts say the project as a whole was built by the team. Adjust them if the model or MLflow work was also his.
- **BIS Banking System** is a **team project** (testing & QA, back-office tasks). **Abay Digital Experience** is an **individual project**.
- Interests and goals are derived from the project list. No hobbies, achievements or employment were invented.
- Project links point to the GitHub profile. Add repository URLs once they are public.

## Privacy

No student ID, address, phone number, grades, documents or credentials are published. The site sets no cookies, makes no third-party requests and has no form that submits data. Search input and translated labels are only ever written with `textContent` (also inside the SVG constellation), never as HTML.
