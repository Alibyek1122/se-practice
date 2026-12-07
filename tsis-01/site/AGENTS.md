# AGENTS.md

Instructions for anyone (human or AI) changing this repository.

## Project scope

Static, single-page, trilingual portfolio for Alibyek Molshylykh (Information Systems student, KBTU). It is hosted on **InfinityFree**, which only serves static files.

## Hard constraints

- Use **only** semantic HTML5, CSS3 and vanilla JavaScript.
- Do **not** add: frameworks (React, Next.js, Vue…), TypeScript, Tailwind, Node.js tooling, a build step, server-side code, databases, paid APIs, analytics, tracking, cookies, external fonts, CDNs or animation libraries.
- The site must work by uploading `index.html`, `css/` and `js/` to `htdocs/`.
- Total source size must stay under 25 MB. Graphics are CSS-only.
- Never invent achievements, qualifications, schools, employment, statistics or personal information. Omit what is not confirmed.
- Never publish student ID, address, phone number, grades, documents or credentials.

## Commands

```bash
python3 -m http.server 8000   # preview at http://localhost:8000
```

There is no build, lint or test command.

## File responsibilities

| File            | Responsibility                                           |
|-----------------|----------------------------------------------------------|
| `index.html`    | Structure. Default Kazakh text for no-JS fallback.       |
| `css/styles.css`| All presentation. Design tokens live in `:root`.         |
| `js/locales.js` | All translatable strings for `kk`, `ru`, `en`.           |
| `js/app.js`     | Behaviour. No content strings except technical ones.     |

## Conventions

- **Translations**: every visible string, `aria-label`, placeholder and meta value needs a key in all three locales in `js/locales.js`. Keys are flat (`section.item`).
  - `data-i18n="key"` sets `textContent`.
  - `data-i18n-attr="attr:key;attr2:key2"` sets attributes.
  - `data-i18n-list="key"` renders an array as `<li>` items.
  - Keep the Kazakh text in `index.html` in sync with `locales.js` (it is the no-JS fallback).
- **Adding a project**: add an `<li class="project" data-project="pN" data-type="individual|team">` to `index.html` and `pN.title`, `pN.summary`, `pN.contribution`, `pN.tags` to every locale. The search index picks it up automatically. Always state individual vs. team work.
- **Security**: user input is written with `textContent` only. Never use `innerHTML`, `insertAdjacentHTML` or `eval` with user or locale data.
- **Palette**: five colours (`--ink`, `--felt`, `--muted`, `--gold`, `--sky`). Do not add new colours without reason.
- **Fonts**: system UI stack + system monospace only.
- **Motion**: animate only `transform`, `opacity` and `clip-path`. Every effect must be disabled under `prefers-reduced-motion: reduce`. Scroll/pointer handlers must be passive and `requestAnimationFrame`-throttled.

## Acceptance criteria

- [ ] Kazakh is the default; Russian and English switch every visible string, label, title and meta description, and update `<html lang>`.
- [ ] Language choice persists via `localStorage` and the site still works when storage is blocked.
- [ ] Switching language keeps the current section in view and keeps the search input value.
- [ ] Search rejects empty queries and queries longer than 80 characters with translated messages; shows a translated no-results message; "Clear" restores all projects.
- [ ] Mobile menu works with keyboard: toggle, `Esc` to close, focus returns to the toggle.
- [ ] Visible focus on all interactive elements; text meets WCAG AA contrast.
- [ ] No horizontal overflow at 360px, 768px and 1440px.
- [ ] `prefers-reduced-motion` disables all animation.
- [ ] Lighthouse mobile performance ≥ 85.
- [ ] No cookies, analytics, external requests or form submissions.
