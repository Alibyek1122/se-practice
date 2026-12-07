# AGENTS.md

Instructions for anyone (human or AI) changing this repository.

## Project scope

Static, single-page, trilingual portfolio for Alibyek Molshylykh (Information Systems student, KBTU). It is hosted on **InfinityFree**, which only serves static files.

Creative concept: «Түндік», one night under the shanyrak. See README.md. Keep the shanyrak/sky canvas as the single signature element, and keep everything around it quiet.

## Hard constraints

- Use **only** semantic HTML5, CSS3 and vanilla JavaScript. Canvas 2D and native SVG are allowed for visuals.
- Do **not** add: frameworks (React, Next.js, Vue…), TypeScript, Tailwind, Node.js tooling, a build step, server-side code, databases, paid APIs, analytics, tracking, cookies, external fonts, CDNs, WebGL libraries or animation libraries.
- The site must work by uploading `index.html`, `css/` and `js/` to `htdocs/`.
- Total source size must stay under 25 MB. No raster images. Graphics are canvas, CSS or inline SVG.
- Never invent achievements, qualifications, schools, employment, statistics or personal information. Omit what is not confirmed.
- Never publish student ID, address, phone number, grades, documents or credentials.

## Commands

```bash
python3 -m http.server 8000   # preview at http://localhost:8000
```

There is no build, lint or test command.

## File responsibilities

| File            | Responsibility                                                    |
|-----------------|-------------------------------------------------------------------|
| `index.html`    | Structure, inline SVG emblems. Default Kazakh text for no-JS.     |
| `css/styles.css`| All presentation. Design tokens live in `:root`.                  |
| `js/locales.js` | All translatable strings for `kk`, `ru`, `en`.                    |
| `js/app.js`     | Behaviour, canvas sky, constellation. No content strings.         |

## Conventions

- **Translations**: every visible string, `aria-label`, placeholder and meta value needs a key in all three locales in `js/locales.js`. Keys are flat (`section.item`).
  - `data-i18n="key"` sets `textContent`.
  - `data-i18n-attr="attr:key;attr2:key2"` sets attributes.
  - `data-i18n-list="key"` renders an array as `<li>` items.
  - Keep the Kazakh text in `index.html` in sync with `locales.js` (it is the no-JS fallback).
- **Adding a project**: add an `<li class="project" data-project="pN" data-type="individual|team">` to `index.html` (with an `aria-hidden` SVG emblem) and `pN.title`, `pN.role`, `pN.summary`, `pN.contribution`, `pN.tags` to every locale. The search index picks it up automatically. Always state individual vs. team work and the primary role.
- **Skills**: the constellation is generated from the `.skill-group` lists after every translation. Add skills to `skills.*Items`. Do not hard-code them in the SVG.
- **Security**: user input and locale data are written with `textContent` only (including SVG `<text>`). Never use `innerHTML`, `insertAdjacentHTML` or `eval`.
- **Palette**: five colours (`--ink`, `--felt`, `--muted`, `--gold`, `--sky`). The canvas uses the same five as RGB constants in `app.js`. Do not add new colours without reason.
- **Fonts**: system UI stack + system monospace only.
- **Motion**:
  - DOM effects animate only `transform`, `opacity`, `clip-path` and SVG `stroke-dashoffset`.
  - The canvas must draw on demand and go idle when the scene is settled.
  - No scroll hijacking: scroll only drives visuals, never position.
  - Every effect must be disabled under `prefers-reduced-motion: reduce`, where the canvas draws a single still frame.
  - Scroll and pointer handlers must be passive and `requestAnimationFrame`-throttled.
  - Pointer effects run only on fine pointers. Low-power devices get the reduced canvas.

## Acceptance criteria

- [ ] Kazakh is the default; Russian and English switch every visible string, label, title and meta description, and update `<html lang>`.
- [ ] Language choice persists via `localStorage` and the site still works when storage is blocked.
- [ ] Switching language keeps the current section in view and keeps the search input value.
- [ ] Search rejects empty queries and queries longer than 80 characters with translated messages; shows a translated no-results message; "Clear" restores all projects.
- [ ] Mobile menu works with keyboard: toggle, `Esc` to close, focus returns to the toggle.
- [ ] Visible focus on all interactive elements; text meets WCAG AA contrast.
- [ ] No horizontal overflow at 360px, 768px and 1440px.
- [ ] `prefers-reduced-motion` disables all animation.
- [ ] The intro never blocks reading or interaction; there is no loading screen.
- [ ] Lighthouse mobile performance ≥ 85.
- [ ] No cookies, analytics, external requests or form submissions.
