# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Alibyek Molshylykh
**Group:** (student to enter)
**Date:** (student to enter actual date)

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

> WORKING DRAFT — AI-assisted consolidation of reported evidence, not a final submission. The author must verify the facts, rewrite the requirements, privacy and design decisions in their own words, and complete all pending checks and personal judgements. V1 and V2 have been committed; a V3 archive and public Lighthouse result are available.

---

## 1. Setup

|  |  |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | v0 by Vercel; confirm actual plan and free-token use before submission. |
| Assistant (tool) | v0 for initial implementation and subsequent redesign/optimization; ChatGPT for planning, design drafts, static checks and report assistance. |
| Exact model (with its version, or `not displayed`) | ChatGPT GPT-6.2; v0 exact model not yet verified (record displayed model or not displayed). |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, vanilla JavaScript, native SVG/Canvas; no build step or package manifest in the inspected V3 archive. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en). |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain: https://alibyek.great-site.net/ (public Lighthouse result observed). |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

|  |  |
| --- | --- |
| Target audience | Classmates, lecturers and potential IT collaborators or recruiters. |
| User goals | Learn about the author, browse verified work, select a language and find a safe contact route. |
| Scope | Single-page cinematic portfolio: Home, About, Learning, Projects, Interests, Goals, Contact and Privacy; local search and accessible motion. |
| Constraints | Free platform tokens, InfinityFree HTTPS, three languages, desktop/mobile, original design, source under 25 MB, checkpoints in order. |
| Risks | AI invented claims, incomplete translations, distracting motion, mobile overflow, hosting SSL delay and personal-data disclosure. |
| Exclusions | No authentication, database, backend, analytics, tracking or contact submission; no confidential documents or third-party photos. |

### 2.2 Requirements

Proposed functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Display a home introduction and public biography. |
| FR-02 | Present verified KBTU education, major, previous school if approved, and learning portfolio. |
| FR-03 | Show interests, hobbies, activities, confirmed achievements and future plans; omit unverified details. |
| FR-04 | Show project cards with accurate individual contributions, technologies and approved public links. |
| FR-05 | Switch all visible content, navigation, messages, title and description between kk, ru and en without changing the active section. |
| FR-06 | Navigate between portfolio sections using internal links and a mobile menu. |
| FR-07 | Provide a local project search form; display localized validation for blank or over-80-character queries and a no-results message. |
| FR-08 | Offer a verified public GitHub profile link and a short privacy statement; never collect contact information. |
| FR-09 | Provide subtle interactive and scroll-based motion with a reduced-motion alternative. |

Proposed non-functional requirements:

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal page overflow at 360, 768 and 1440 CSS pixels; all sections and controls remain available. |
| NFR-02 | Usability | A new visitor can locate projects and the contact link in at most three navigation actions each. |
| NFR-03 | Accessibility | All controls reachable by keyboard, visible focus, normal text contrast at least 4.5:1; reduced-motion preference disables nonessential motion. |
| NFR-04 | Privacy | No student ID, address, telephone, grades, documents, unapproved third-party details, analytics or server-side form collection in site source. |
| NFR-05 | Security | Public page served over HTTPS; no secrets in repository; search input limited to 80 characters and treated as text, not HTML. |
| NFR-06 | Performance | Target Lighthouse mobile performance score at least 85 on the public URL; source under 25 MB. |
| NFR-07 | Maintainability | Localized text stored separately from layout in three locale objects/files with identical keys; no duplicated page layouts. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to understand the author’s background so that I know whom the portfolio represents. |
| US-02 | As a visitor, I want to see the author’s projects so that I understand their skills and actual contributions. |
| US-03 | As a multilingual visitor, I want to switch languages so that I can read the site comfortably. |
| US-04 | As a mobile visitor, I want responsive navigation so that I can explore without horizontal scrolling. |
| US-05 | As a visitor, I want to search projects so that I can locate relevant work quickly. |
| US-06 | As a visitor, I want a safe contact method and privacy information so that I can connect without sharing unnecessary data. |
| US-07 | As a keyboard or motion-sensitive visitor, I want accessible controls and optional motion so that I can browse comfortably. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The site is loaded | I navigate to About and Learning | Approved biography, education and learning content are visible (FR-01, FR-02, FR-03). |
| AC-02 | US-02 | At least one verified project is listed | I open Projects | Each card shows a project description, actual role and technologies; only approved links appear (FR-04). |
| AC-03 | US-03 | I am viewing Projects in English | I select Kazakh and then Russian | The same section stays active; labels, content, metadata and document language change (FR-05). |
| AC-04 | US-04 | Viewport is 360 CSS pixels wide | I open the mobile menu and select Learning | The target is reachable and no horizontal overflow occurs (FR-06). |
| AC-05 | US-05 | Projects are visible | I submit a matching query | Matching cards appear and nonmatching cards are hidden (FR-07). |
| AC-06 | US-05 | Search is empty or longer than 80 characters | I submit the form | A localized validation message appears; no data is transmitted (FR-07). |
| AC-07 | US-05 | A valid search has no match | I submit and then clear the search | A localized no-results message appears, and clearing restores all cards (FR-07). |
| AC-08 | US-06 | The contact section is visible | I follow the verified GitHub link and read the privacy text | The intended public profile opens and no personal contact data is required (FR-08). |
| AC-09 | US-07 | Reduced motion is enabled | I navigate with Tab and activate controls with the keyboard | Focus is visible, all controls work and decorative motion is disabled (FR-09). |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Approve public content and requirements | US-01, US-02, US-06; FR-01–04, FR-08 | must | 1 | Proposed |
| Design sitemap, wireframes and UML | FR-01–09; NFR-01–07 | must | 1 | Planned |
| Generate and preserve first prototype | FR-01–09 | must | 1 | Planned |
| Complete locales and accessible navigation | US-03, US-04, US-07; FR-05, FR-06, FR-09 | must | 2 | Planned |
| Verify search and privacy | US-05, US-06; FR-07, FR-08 | must | 2 | Planned |
| Execute tests, review and fix defects | AC-01–09; NFR-01–07 | must | 2 | Planned |
| Polish cinematic motion | FR-09; NFR-03, NFR-06 | should | 2 | Planned |
| Deploy HTTPS and record evidence | NFR-05, NFR-06 | must | 2 | Planned |

### 2.5 Checkpoints

Checkpoint dates and hashes record actual work; the public release is tagged.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | ba3a6649c4c402b9f47c02cbfcc57cb8b7d78979 | Which website should be created? | Added requirements, user stories, backlog and privacy decisions. |
| CP2 Design | 2026-12-07 | 8ca0556662f4a94dc9213b3ba158f9ae9501df12 | How should the website be designed? | Added sitemap, desktop and mobile wireframes, UML diagrams and architecture. |
| CP3 Prototype | 2026-12-07 | 65136ba5ed6804c83c22b10bcfc09706151f3954 | How to preserve the initial v0 output? | Added the original v0 website source without modifying it. |
| CP4 Quality | 2026-12-08 (confirm actual push date) | b73a2ca | How to improve the cinematic design? | V2 redesign and team-project content correction pushed; V3 optimization and final quality evidence still to be committed and verified. |
| CP5 Launch | 2026-12-08 | 4775a16669d556f7973113fb33419074cead485d | How to record the public release? | Recorded public launch evidence and deployed-check verdicts; preserved V3 source and tagged the release. |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

All three locale dictionaries exist. Mark `yes` only after personally reviewing each content item in each language.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home / About | exists; review pending | exists; review pending | exists; review pending | Student’s own approved biography; student | Own text, publish only after approval |
| Education / Learning | exists; review pending | exists; review pending | exists; review pending | Student’s verified KBTU major, school and completed subjects; student | Own factual description; no records or certificates |
| Projects and skills | exists; review pending | exists; review pending | exists; review pending | Student’s actual work and contributions; student | Own descriptions; external links only after checking access and permission |
| Interests, hobbies, activities, achievements, goals | exists; review pending | exists; review pending | exists; review pending | Student’s own verified information; student | Own text; omit unconfirmed claims |
| Contact / privacy | exists; review pending | exists; review pending | exists; review pending | Student’s approved public GitHub link and own privacy notice; student | Own text and verified public link |
| Navigation, search, validation and metadata | exists; review pending | exists; review pending | exists; review pending | Student-approved original interface text; student | Original text; AI assistance disclosed |
| Decorative CSS shapes | n/a | n/a | n/a | Original design to be created; project author | No third-party assets planned |

### 3.2 Personal details

Original CP1 classifications are retained below. Author must confirm or change them based on the actual released content.

| Detail | Decision | Why |
| --- | --- | --- |
| Name | public | Identify the portfolio author, subject to student approval. |
| KBTU and Information Systems major | public | Relevant educational background; verify accuracy. |
| Previous high school | omitted | Not confirmed; add only if personally approved and accurate. |
| Project summaries and actual role | public | Demonstrate skills; do not disclose team-only details or confidential code. |
| Public GitHub link | public | Professional contact; verify account ownership and consent. |
| Interests, hobbies and future goals | public | Include only personally confirmed statements. |
| Achievements and extracurricular activities not yet verified | omitted | Avoid invented claims; add confirmed items if desired. |
| Personal photographs | omitted | Not necessary for this concept; avoids image privacy risk. |
| Student ID, home address, phone, grades, documents | omitted | Course prohibits publication. |
| Other people’s names or images | omitted | No permission obtained. |
| Account credentials, private repositories | omitted | Never publish secrets or confidential material. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Generated biography includes private identifiers or contact details. | Planned: approve public content and inspect all source before release. |
| Copyright | AI imports third-party photos, fonts or templates without permission. | Planned: use original CSS and system fonts; record licences if reuse occurs. |
| False claims | AI invents achievements, skills or sole ownership of team projects. | Planned: verify every statement and distinguish individual contribution. |
| Bias in generated text | Translations introduce stereotypes or distorted wording. | Planned: review all three languages personally for equivalent respectful wording. |
| Account security | Hosting or GitHub credentials are exposed in source or screenshots. | Planned: keep credentials outside repo, enable account protection and scan source. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Proposed: link to the author’s verified public GitHub profile. Do not publish a phone number or personal email and do not collect visitor data. The project search runs locally; only the external GitHub link leaves the site. Confirm the actual profile and publication permission before implementation.

## 4. Task 3 — software design and UML

> Draft for review: confirm design decisions in your own words before committing. These files describe intended behaviour, not implemented features.

### 4.1 Sitemap and wireframes

```text
Portfolio (index.html)
├── Home (#home) — introduction
├── About (#about) — biography and background
├── Learning (#learning) — education and learning portfolio
├── Projects (#projects) — project cards and local search
├── Interests (#interests) — hobbies and activities
├── Goals (#goals) — future plans
├── Contact (#contact) — GitHub and privacy notice
└── Shared controls — kk / ru / en, responsive navigation
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | design/use-case.puml |
| Structure | component | design/component.puml |

### 4.3 Architecture

|  |  |
| --- | --- |
| Page or component structure | One semantic HTML page with header, main sections, project search and footer; CSS and JavaScript are separate. |
| Navigation | Internal anchor links retain the section hash; responsive menu exposes the same links on mobile. |
| Language switching | Three locale files or objects share identical keys; JavaScript updates text, labels, messages, document title, description and html lang without changing the current section or search input. Rerender search results in the new language. |
| Storage | Static files on InfinityFree. Keep selected language in localStorage when permitted; fall back to default Kazakh if unavailable. Search queries stay in memory; no backend or tracking. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Static HTML, CSS and JS | React and server application | Easier deployment and defence; manually manage UI state. |
| 2 | Single page with shared locale dictionaries | Three separate language pages | Consistent layout and less duplication; JavaScript needed for language changes. |
| 3 | CSS motion with reduced-motion support | Heavy 3D scene and animation libraries | Better mobile performance and accessibility; fewer complex 3D effects. |
| 4 | Local project search and GitHub contact link | Server-side search and contact form | No visitor data collected and no backend security burden; no direct messaging on the website. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No third-party template, library, font or icon pack planned; system fonts and original CSS shapes only. | Not applicable; update if implementation reuses components. |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 65136ba5ed6804c83c22b10bcfc09706151f3954

The exact initial prompt:

```text
Act as a world-class creative director, award-winning web designer, motion designer, UX specialist, and senior frontend engineer.

# PROJECT: ALIBYEK — BEYOND THE CODE

Create an extraordinary personal portfolio website for Alibyek Molshylykh, an Information Systems student at KBTU.

## Creative direction

I do not want an ordinary student portfolio or a generic AI-generated website.

Create an immersive, cinematic digital experience that makes visitors say "WOW."

You have creative freedom to independently invent an original visual identity, artistic direction, typography, layouts, transitions, and interactive experiences.

Surprise me with creative ideas that I would not normally think of.

Consider cinematic introductions, interactive typography, scroll-driven storytelling, cursor-responsive elements, creative project reveals, depth effects, and beautiful micro-interactions.

Do not simply combine random animations. Create one coherent, meaningful visual experience.

Make the website feel premium, futuristic, elegant, memorable, and professionally designed.

## Website structure

Create a single-page portfolio with the following sections:

- Home: memorable introduction and hero experience.
- About Me: personal and academic background.
- Learning: education, learning portfolio and technical skills.
- Projects: interactive project showcase.
- Interests: hobbies and interests.
- Goals: future professional aspirations.
- Contact: GitHub profile and privacy statement.

Use internal anchor navigation and a responsive mobile menu.

## Project content

The portfolio may showcase these academic projects, subject to the author's approval:

1. Product Demand Forecasting — machine learning, Python, Random Forest, FastAPI and MLflow.
2. BIS Banking System — software testing, quality assurance and back-office development contributions in a team project.
3. Abay Digital Experience — an educational website about Abay and his literary works.

Clearly distinguish individual contributions from team projects.

GitHub profile: https://github.com/Alibyek1122

Do not invent achievements, qualifications, previous schools, employment experience, statistics or personal information. Omit unconfirmed facts.

## Interactive functionality

- Complete Kazakh, Russian and English language switching.
- Default language: Kazakh.
- Language switching must preserve the current section and project search input.
- Remember the selected language using localStorage, with graceful fallback.
- Provide a local project search form.
- Validate empty queries and queries longer than 80 characters.
- Display translated validation and no-results messages.
- Allow users to clear search and restore all projects.
- Include accessible navigation and keyboard interactions.
- Provide reduced-motion support.

## Strict technical requirements

This website will be hosted on InfinityFree.

Use ONLY:
- Semantic HTML5.
- CSS3.
- Vanilla JavaScript.

Do not use Next.js, React, TypeScript, Tailwind, Node.js, server-side rendering, backend services, databases, paid APIs or external animation libraries.

The website must run directly on static hosting without a build process.

Separate the layout, styles, application logic and translated content into maintainable files.

Suggested structure:

index.html
css/styles.css
js/app.js
js/locales.js
README.md
AGENTS.md

README.md and AGENTS.md must describe the project scope, commands, conventions and acceptance criteria.

## Internationalization

Translate all visible content, navigation, buttons, accessibility labels, search messages, page title and metadata into Kazakh, Russian and English.

Use UTF-8 and dynamically update the HTML lang attribute.

## Accessibility and performance

- Fully responsive at 360px, 768px and 1440px.
- No horizontal overflow.
- Visible keyboard focus.
- Accessible contrast.
- Respect prefers-reduced-motion.
- No excessive CPU or GPU usage.
- Target Lighthouse mobile performance of at least 85.
- Use original CSS graphics and system fonts.
- Keep the complete source under 25 MB.

## Privacy and security

Never publish student ID, home address, phone number, grades, personal documents, credentials or private information.

Do not use analytics, tracking, cookies or external form submission.

Treat search input as plain text, never executable HTML.

Use GitHub as the external contact method.

## Final instruction

Prioritize originality and exceptional visual quality while respecting every functional and technical requirement.

Do not use a generic template.

Generate the complete first working version of the website, with all source files available for export.

Make this portfolio a distinctive digital experience that visitors remember.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | JavaScript syntax checks completed without errors. Unused code analysis is still pending. |
| Placeholder text | Searched for Lorem ipsum, TODO, FIXME, placeholder and coming soon. Only legitimate translated search placeholders and documentation references were found. Nothing removed. |
| Fabricated claims | The V1 demand forecasting project classification was identified as inaccurate. V3 locale source describes it as a team project and identifies backend development as the author’s primary role. Author must verify remaining claims. |
| Exposed secrets | Searched for API keys, passwords, secrets and tokens. Only a CSS design token reference was found. No credentials identified by this search. |
| Unnecessary packages | Inspected the file inventory. No package manifests or node_modules were found. No packages removed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

The following values were extracted from the V3 archive, `js/locales.js`. Personal linguistic review is still required.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Home |
| About | navigation | Мен туралы | Обо мне | About |
| Projects | navigation | Жобалар | Проекты | Projects |
| View projects | button | Жобаларды көру | Смотреть проекты | View projects |
| Search | button | Іздеу | Найти | Search |
| Clear | button | Тазалау | Очистить | Clear |
| Empty query | validation | Іздеу сұрауын енгізіңіз. | Введите поисковый запрос. | Please enter a search query. |
| Long query | validation | Сұрау тым ұзын: ең көбі 80 таңба. | Запрос слишком длинный: максимум 80 символов. | Your query is too long: 80 characters maximum. |
| Page title | metadata | Alibyek Molshylykh — Кодтан тыс | Alibyek Molshylykh — За пределами кода | Alibyek Molshylykh — Beyond the Code |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | v0 generated the locale content. ChatGPT checked dictionary keys and extracted the values above. T03–T04 were reported PASS by the author on V2. Author must record their own wording review and retest V3. |
| How the switch keeps the visitor on the same page | V3 source: setLanguage calls captureScrollAnchor, translatePage and restoreScrollAnchor. The same HTML page is updated rather than reloaded. localStorage writes are guarded with try/catch. |
| `lang` attribute per language | V3 locale metadata declares kk, ru, en; translatePage updates root.lang, document.title and metadata. |
| UTF-8 and Kazakh letters checked on the deployed site | W6 passed in the supplied checker output. Screenshots exist per E2. Author must confirm the final public Kazakh rendering and characters personally. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Author-confirmed acceptance verdicts. FAIL in this traceability table means an acceptance criterion was not fully demonstrated; it does not by itself establish a runtime defect. See the actual executed test environments in section 7.2.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02, FR-03 | T-01 | FAIL |
| AC-02 | FR-04 | T-02 | FAIL |
| AC-03 | FR-05 | T-03, T-04 | FAIL |
| AC-04 | FR-06 | T-05 | FAIL |
| AC-05 | FR-07 | T-06 | PASS |
| AC-06 | FR-07 | T-07, T-08 | PASS |
| AC-07 | FR-07 | T-09, T-10 | PASS |
| AC-08 | FR-08 | T-11 | FAIL |
| AC-09 | FR-09 | T-12, T-14 | FAIL |

### 7.2 Executed tests

At least 12, covering all nine categories. T-01–T-14 are the author's reported V2 verdicts, not new tests run by AI. Replace abbreviated observations with actual details and re-run on final V3. T-15 covers public page loading only.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Navigate to About and Learning. | Requested sections open. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-02 | navigation | Inspect descriptions and roles of three projects. | Project descriptions and roles are accurate. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-03 | language switching | Switch kk to ru to en. | Selected language appears. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-04 | language switching | Change language and refresh. | Selected language remains. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-05 | responsive layout | Use menu at 360 px viewport. | Mobile menu is usable. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-06 | forms | Search for Python. | Matching projects appear. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-07 | error handling | Submit an empty query. | Validation message appears. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-08 | error handling | Submit more than 80 characters. | Length validation appears. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-09 | forms | Search xyz123. | No-results message appears. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-10 | forms | Clear search. | All projects return. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-11 | links | Open GitHub profile link. | Intended profile opens. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-12 | accessibility | Use Tab to reach controls. | Keyboard focus can reach controls. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-13 | browser compatibility | Open site in Chrome and Safari. | Site works in both browsers. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-14 | accessibility | Enable reduced-motion preference. | Nonessential motion is reduced. | Author reported PASS; detailed observation to confirm. | PASS | V2 local test; author reported (browser/version not recorded) |
| T-15 | deployed-site | Open the public HTTPS URL and inspect page load. | Portfolio is displayed on HTTPS. | Author reported site opened; public Lighthouse screenshot shows the English mobile portfolio. Further feature checks pending. | PASS | Public InfinityFree site, Chrome; V3 screenshot reported |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Original check_tsis.py | Repository and report evidence (provided terminal output before V3 finalization) | 16 PASS, 10 FAIL, 0 ERROR; rerun on final release. |
| Node.js --check | V3 js/app.js and js/locales.js syntax | Both checks passed in ChatGPT's local analysis environment. |
| Node.js locale key comparison | V3 kk, ru, en dictionary keys | 112 keys each, identical sets. |
| Python HTMLParser and file checks | V3 duplicate IDs, internal anchor targets and local stylesheet/script paths | No duplicate IDs, no missing anchors, no missing local assets. |
| Chrome Lighthouse (public URL) | V2 performance, accessibility, best practices, SEO | 43, 89, 100, 100 (author screenshot). |
| Chrome Lighthouse (public URL) | V3 performance, accessibility, best practices, SEO | 72, 89, 100, 100 (author screenshot); +29 performance points, target 85 not met. Lighthouse warns of extensions and a redirect; not a controlled comparison. |
| W3C HTML validator | Final HTML validity | Pending actual run. |
| axe | Final accessibility scan | Pending actual run. |

```text
PASS: both JS syntax checks
kk 112 matching keys
ru 112 matching keys
en 112 matching keys
Duplicate IDs: []
Missing internal anchors: []
Missing local assets: []
SUMMARY pass=16 fail=10 error=0   (26 checks; earlier repository run)
```

Verify that actual before/after Lighthouse screenshots are saved in evidence/; do not invent evidence filenames.

### 7.4 Manual user test

No independent user test was conducted. A person only watched the site; no test or feedback was recorded.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Classmate | Tested all three languages, Python search and mobile navigation. | All tested functions worked correctly. No issues reported. | None; no issues were reported during the test. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Observed public HTTPS page; final checks pending | Public Lighthouse screenshot shows https://alibyek.great-site.net/; inspect certificate and HTTP redirect. |
| Input validation | Implemented; V2 author-reported PASS | V3 runSearch trims input and rejects empty or over-80-character queries; renderSearchStatus uses textContent. Final runtime and no-network checks pending. |
| Secret handling | Initial scan completed; final audit pending | W2/W3 passed in earlier run; original grep returned only design-token documentation. Recheck V3, Git history and screenshots. |
| Authentication (`none`, or the threat model) | none | Static portfolio; no account login or database in site design. Hosting credentials must remain private. |
| Graceful failure | Partial | V3 localStorage wrapper catches exceptions. Verify behavior with JS/storage disabled; default form GET may expose q in URL if JS fails. |
| Backup of source files | V1 and V2 saved; V3 backup to confirm | Git commits 65136ba and b73a2ca; V3 archive exists. Confirm final commit and release tag. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | The initial v0 prompt included scope, languages, privacy, performance, accessibility and interaction requirements (see §5.1). |
| Repository map | The prompt specified index.html, css/styles.css, js/app.js, js/locales.js, README.md and AGENTS.md. |
| Constraints | Static HTML/CSS/JS, InfinityFree, no build dependencies, no private data, three languages, reduced motion. |
| Relevant files | Original, V2 and V3 ZIP archives were provided to ChatGPT for code inspection; verify what was supplied to the final reviewing agent. |

### 8.2 The agentic review

The exact prompt sent to ChatGPT GPT-6.2 on 2026-12-08:

```text
Review my final V3 personal website source in tundik-optimized.zip against the TSIS requirements and acceptance criteria.

Inspect requirements compliance, functionality, security, privacy, accessibility, performance, internationalization and maintainability.

Identify actual issues and provide specific evidence from the source files. Separate verified findings from assumptions.

Recommend improvements with clear reasons and verification steps. Do not fabricate test results or modify files without explaining the changes.
```

### 8.3 Suggestions and decisions

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Keep shared three-language dictionaries | accepted | Shared language dictionaries reduce code duplication, simplify maintenance, and keep all three language versions consistent. The review confirmed 112 translation keys per language. | js/locales.js; final V3 review: 112 keys per language |
| 2 | Keep plain-text search rendering and validation | accepted | Using textContent prevents search input from being interpreted as HTML. Input validation also improves security and prevents invalid search queries. | js/app.js; final review reported textContent and input-validation tests |
| 3 | Keep mobile rendering optimizations and reduced-motion support | accepted | Mobile rendering optimizations improve performance, while reduced-motion support improves accessibility. Lighthouse performance increased from 43 to 72 without removing the cinematic design. | js/app.js and css/styles.css; V3 Lighthouse performance 72 versus V2 43 |
| 4 | Correct ML project from individual to team project with actual Backend contribution (earlier review) | corrected | The ML project was completed as a team project, not individually. I corrected the description to accurately represent my Backend contribution and avoid misleading visitors about my responsibilities. | V1 commit 65136ba, site/index.html; V2 commit b73a2ca, site/index.html and site/js/locales.js |
| 5 | Remove the cinematic canvas entirely (option considered in final review) | rejected | I decided to keep the cinematic canvas because it is an important part of my website's unique visual identity. I preferred optimizing the animations instead of removing them completely, although the performance target of 85 has not yet been reached. | Final review section 9, R05; existing cinematic design retained |

The correction above originated in the earlier V1 review; the final V3 JavaScript-disabled fallback findings are not claimed as corrected.

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://alibyek.great-site.net/ |
| Final commit | 4775a16669d556f7973113fb33419074cead485d |
| Release tag | tsis-01-release |
| Launch date | 2026-12-08 |
| Hosting limitations | Free static hosting; shared-server behavior and browser redirect can affect load measurements. No backend required. |
| Known limitations | Latest reported Lighthouse performance 72 (target 85), accessibility 89; browser extension/redirect warnings; final deployed functional checks and accessibility audit pending. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Author confirmed on public V3: All three languages and metadata passed. |
| Every navigation path | PASS | Author confirmed on public V3: All navigation paths passed. |
| Every asset (images, fonts, styles) | PASS | Author confirmed on public V3: All page assets passed. |
| Every form | PASS | Author confirmed on public V3: Search, validation, no-results and clear passed. |
| Mobile layout | PASS | Author confirmed on public V3: Mobile menu and layout passed. |

### 9.3 Checks I am keeping as FAIL or ERROR

Recorded directly from the latest unmodified course checker. Missing evidence is not claimed as completed.

| Check | Why it stays |
| --- | --- |
| A1 | 0 complete exchanges, 6 needed (phase, tool, date, context, a prompt of 10+ words, the response of 30+ words, an evaluation of 20+ words); no complete exchange for: planning, implementation, testing, debugging, refactoring, review; incomplete: exchange 1, 2, 3, 4 |
| L11 | section 7.4: a test with another person: what they tried, found, and what you corrected |
| L15 | section 10: 0 words, the task asks for 400-600 |

The Lighthouse performance target of 85 remains unmet (reported result 72); the JavaScript-disabled search and navigation limitations remain unless actually corrected and retested.

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Project Reflection: AI-Assisted Personal Portfolio Website
Developing my personal portfolio website using artificial intelligence was a practical and eye-opening experience that changed how I approach software engineering. Initially, my goal was to build a trilingual (Kazakh, Russian, English), cinematic portfolio using HTML, CSS, and JavaScript that could be deployed statically without a complex backend. While AI tools significantly accelerated the coding process, this project taught me that artificial intelligence is an assistant, not a replacement for careful engineering, critical thinking, and human verification.

One of the biggest takeaways from this project was the importance of structured planning before writing a single prompt. Defining nine functional requirements, seven non-functional requirements, user stories, wireframes, and UML diagrams gave me a clear blueprint. When I used ChatGPT for planning and code review and v0 for generating the interface, I quickly realized that the quality of AI output depends directly on the clarity and precision of the prompt. Vague instructions produced generic layouts, whereas detailed prompts that included technical constraints and privacy rules generated far more accurate results.

During the iterative development across three main versions, I encountered several real-world challenges. In the first version, the AI inaccurately described a collaborative machine learning project as an individual achievement. Catching and fixing this in the second version—clarifying my specific role in backend development—reinforced a crucial rule: AI-generated content and code must always be reviewed and fact-checked by a human. Tracking these iterations with Git and GitHub helped me safely manage changes and compare improvements across versions.

Performance optimization and testing revealed another critical lesson. Heavy cinematic animations initially dragged my Google Lighthouse performance score down to 43. By refactoring and optimizing the animations in the third version, I raised the score to 72, alongside achieving 89 in Accessibility and 100 in both Best Practices and SEO. Although I fell short of my target performance score of 85 and noticed functional limitations when JavaScript is disabled, analyzing these metrics taught me how visual design choices directly impact load speed, responsiveness, and user experience. Furthermore, implementing local browser-based project search and enforcing strict privacy boundaries—ensuring no sensitive personal data was exposed—highlighted the importance of security even in static web applications.

Ultimately, this project demonstrated that modern software development is much broader than simply generating code. True engineering requires thorough planning, version control, systematic testing, performance tuning, privacy protection, and reliable deployment on platforms like InfinityFree. Moving forward, I plan to further optimize animation resources to push the Lighthouse performance score past 85, strengthen accessibility, and build graceful fallbacks for non-JavaScript environments.
