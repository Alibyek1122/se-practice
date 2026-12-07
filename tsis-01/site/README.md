# ALIBYEK — BEYOND THE CODE

A trilingual (Kazakh · Russian · English) single-page portfolio for **Alibyek Molshylykh**, an Information Systems student at KBTU.

The visual idea: the visitor stands inside a yurt looking up through the **shanyrak**, the yurt’s crown, at the night sky. The shanyrak is drawn entirely in CSS. It assembles itself on load, tilts with the cursor, turns as you scroll, and stays in the background as a quiet watermark across the page.

## Scope

Single page with anchor navigation:

| Section    | Anchor       | Content                                                    |
|------------|--------------|------------------------------------------------------------|
| Home       | `#home`      | Cinematic intro, name scramble, cursor-reactive letters    |
| About Me   | `#about`     | Personal and academic background, scroll-lit statement     |
| Learning   | `#learning`  | Education (KBTU), learning portfolio, technical skills     |
| Projects   | `#projects`  | Local search + three academic projects (individual/team)   |
| Interests  | `#interests` | Interests derived from the projects                        |
| Goals      | `#goals`     | Professional aspirations                                   |
| Contact    | `#contact`   | GitHub profile + privacy statement                         |

## Stack

Semantic HTML5, CSS3 and vanilla JavaScript only. No frameworks, build step, backend, database, analytics, cookies, external fonts or animation libraries.

```
index.html        Layout and default (Kazakh) content
css/styles.css    All styles, including the CSS-only shanyrak
js/locales.js     Every translated string (kk, ru, en) + metadata
js/app.js         i18n, navigation, search, scroll and pointer effects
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

- **Language switching**: Kazakh (default), Russian and English. The selection is stored in `localStorage` (falls back to memory if storage is blocked). Switching keeps the current section in view and keeps the search input untouched. `<html lang>`, page title and meta description update too.
- **Project search**: local, plain-text matching across all three languages. Validates empty input and queries over 80 characters, with translated messages. "Clear" (or `Esc` in the field) restores all projects.
- **Accessibility**: skip link, landmarks, visible focus, `aria-current` on the active nav link, `aria-expanded` disclosures, an `inert` background while the mobile menu is open, `Esc` to close the menu, live region for search results.
- **Reduced motion**: with `prefers-reduced-motion: reduce`, every animation, scramble, tilt and scroll effect is disabled.
- **Performance**: no external requests, system fonts, transform/opacity-only animations, `requestAnimationFrame`-throttled scroll and pointer handlers that stop when idle.

## Content to confirm with the author

The following was written from the brief and should be reviewed before publishing:

- Product Demand Forecasting and Abay Digital Experience are labelled **individual projects**. BIS Banking System is labelled a **team project**.
- Project contribution texts, interests and goals are derived from the project list. No hobbies, achievements or employment were invented. Replace them with confirmed details where needed.
- Project links point to the GitHub profile. Add repository URLs once they are public.

## Privacy

No student ID, address, phone number, grades, documents or credentials are published. The site sets no cookies, makes no third-party requests and has no form that submits data. Search input is only ever written with `textContent`, never as HTML.
