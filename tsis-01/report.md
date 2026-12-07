# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Alibyek Molshylykh
**Group:** (student to enter)
**Date:** (student to enter actual date)

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

> WORKING DRAFT — AI-generated planning suggestions, not a student-authored baseline. Rewrite the requirements, privacy decisions and design decisions in your own words, confirm the facts and plan before committing. No implementation, tests or publication have been completed.

---

## 1. Setup

|  |  |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Proposed: v0 by Vercel, free plan only; confirm availability before coding. |
| Assistant (tool) | v0 for first output (not yet used); ChatGPT for planning assistance. |
| Exact model (with its version, or `not displayed`) | ChatGPT GPT-6.2 for planning; v0 model to record when first used. |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Proposed HTML5, CSS3 and vanilla JavaScript; no external dependencies. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en). |
| Hosting (InfinityFree, the subdomain) | InfinityFree free subdomain; actual name and HTTPS URL not yet obtained. |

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

Record only actual push dates and hashes. These rows describe planned changes, not completed work.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-07 | ba3a6649c4c402b9f47c02cbfcc57cb8b7d78979 | Which website should be created? | Added requirements, user stories, backlog and privacy decisions. |
| CP2 Design | 2026-12-07 | 8ca0556662f4a94dc9213b3ba158f9ae9501df12 | How should the website be designed? | Added sitemap, desktop and mobile wireframes, UML diagrams and architecture. |
| CP3 Prototype | 2026-12-07 | 65136ba5ed6804c83c22b10bcfc09706151f3954 | How to preserve the initial v0 output? | Added the original v0 website source without modifying it. |
| CP4 Quality |  |  |  | Planned: complete languages, tests and review. |
| CP5 Launch |  |  |  | Planned: deploy, tag, evidence and reflection. |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Language versions do not exist yet. Mark `yes` only when each version actually exists and has been reviewed.

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home / About | not yet | not yet | not yet | Student’s own approved biography; student | Own text, publish only after approval |
| Education / Learning | not yet | not yet | not yet | Student’s verified KBTU major, school and completed subjects; student | Own factual description; no records or certificates |
| Projects and skills | not yet | not yet | not yet | Student’s actual work and contributions; student | Own descriptions; external links only after checking access and permission |
| Interests, hobbies, activities, achievements, goals | not yet | not yet | not yet | Student’s own verified information; student | Own text; omit unconfirmed claims |
| Contact / privacy | not yet | not yet | not yet | Student’s approved public GitHub link and own privacy notice; student | Own text and verified public link |
| Navigation, search, validation and metadata | not yet | not yet | not yet | Student-approved original interface text; student | Original text; AI assistance disclosed |
| Decorative CSS shapes | n/a | n/a | n/a | Original design to be created; project author | No third-party assets planned |

### 3.2 Personal details

Proposed classifications — confirm or change each yourself before CP1. Public means permission to publish is still to be confirmed, not that publication has occurred.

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
| Fabricated claims | Manual verification of personal information and project descriptions is pending. |
| Exposed secrets | Searched for API keys, passwords, secrets and tokens. Only a CSS design token reference was found. No credentials identified by this search. |
| Unnecessary packages | Inspected the file inventory. No package manifests or node_modules were found. No packages removed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
