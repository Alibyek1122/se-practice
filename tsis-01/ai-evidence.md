# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

> REVIEW DRAFT. Recovered conversation text is retained. Evaluation drafts are AI-assisted suggestions based on the recorded project evidence; they are not independently written student evaluations. Review and rewrite them personally before submission. Missing original exchanges are explicitly identified. This file does not yet satisfy A1.

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | ChatGPT / GPT-6.2; confirm plan used |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Git status, commit history, pending CP5 and release checklist. Planning the release, not initial CP1/CP2. |

### Prompt

```text
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 % git status
git log -6 --oneline
git tag
On branch tsis-01
Your branch is up to date with 'origin/tsis-01'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   AI_USAGE.md
        modified:   ai-evidence.md
        modified:   report.md
        modified:   submission.yml

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        ../.DS_Store
        .DS_Store
        evidence/lighthouse-after.png

no changes added to commit (use "git add" and/or "git commit -a")
ffe2f33 (HEAD -> tsis-01, origin/tsis-01) tsis-01: CP4 optimize performance and add evidence
b73a2ca tsis-01: CP4 improve cinematic animations and correct project content
ec99960 tsis-01: CP3 document initial prompt and implementation
65136ba tsis-01: CP3 preserve initial v0 output
8ca0556 tsis-01: CP2 design wireframes and UML
ba3a664 tsis-01: CP1 requirements and privacy
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 %
```

### Response

````text
V3 нұсқасы GitHub-та сақталған: `ffe2f33`. Енді алдымен **L4 және L14** бойынша CP5 пен release tag-ті реттейміз.

### 1-қадам. CP5 commit жасау

Terminal-ға көшір:

```bash id="kloeug"
git add evidence/lighthouse-after.png
git commit -m "tsis-01: CP5 record final Lighthouse evidence"
```

### 2-қадам. Release tag атауын анықтау

```bash id="fz366u"
grep -nE 'tag|CP5' ~/Downloads/tsis_finish.py
```

### 3-қадам. Соңғы commit-ті анықтау

```bash id="g40aws"
git log -1 --format="%H %ad %s" --date=short
```

Осы үш команданың нәтижесін жібер.

**Маңызды:** `.DS_Store` файлдарын GitHub-қа қоспаймыз. Қалған құжаттардағы нақты расталмаған тест нәтижелерін де түзету керек.

Сайттың HTML, CSS, JavaScript кодтарына енді тимейміз.
````

### My evaluation


<!-- AI-assisted evaluation draft: verify and rewrite in your own words before using. -->

**Draft for student review — not yet a personal evaluation:** The release plan helped me understand which files to commit and why the release tag was important. The terminal output later showed CP5 commit 4775a16 and the tag tsis-01-release. I kept the website source unchanged during the final documentation work.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | v0 by Vercel / verify actual model and plan |
| Date | 2026-12-07 |
| Context given (files, requirements, constraints) | Personal portfolio requirements, planned static architecture, language and privacy constraints. |

### Prompt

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

### Response

```text

```

<!-- Copy the complete first v0 response from the v0 conversation. Initial code commit: 65136ba5ed6804c83c22b10bcfc09706151f3954. If code is omitted, use the exact course-approved omission format with actual line counts and file paths. -->

### My evaluation


<!-- AI-assisted evaluation draft: verify and rewrite in your own words before using. -->

**Draft for student review — not yet a personal evaluation:** The first generated website gave me a working static portfolio with three languages and a cinematic design. One problem was the incorrect description of my machine learning project. The later version corrected my role to backend development in a team project.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | ChatGPT / GPT-6.2; confirm plan used |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Final V3 public deployment; interactive launch script asks for real results in five categories. |

### Prompt

```text
Check the public site: all 3 languages, every navigation path, every asset, search form, mobile layout.
For each category in that order, enter p (actually passed), f (actually failed), or n (not tested).
Five results, e.g. p p p p p:
```

### Response

````text
Егер жарияланған V3 сайтында үш тіл, навигация, барлық ресурстар, іздеу және мобильді нұсқаны тексеріп, барлығы дұрыс жұмыс істесе:

```text id="kcliwn"
p p p p p
```

Enter бас. Тексерілмеген бөлімге `n`, жұмыс істемеген бөлімге `f` жаз.
````

### My evaluation


<!-- AI-assisted evaluation draft: verify and rewrite in your own words before using. -->

**Draft for student review — not yet a personal evaluation:** The instructions explained how to record five public website test categories without claiming untested features as passed. I entered five p results in the launch script. The report should reflect only the checks I actually performed on the deployed V3 website.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | ChatGPT / GPT-6.2; confirm plan used |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Interactive script input was mixed with copied text; checker showed misleading L11 PASS and remaining failures. |

### Prompt

```text
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 % cd ~/se-practice-tsis/tsis-01
python3 ~/Downloads/tsis_finish.py
Backups: /var/folders/wh/_cbpjqvs04g4rgdm8dwxmgqh0000gn/T/tsis-doc-backup-f3hgi4pr

L9 — acceptance criteria: read report section 2.3 before answering.
Enter only criteria you actually verified. Prior V2 PASS tests do not automatically prove final V3 acceptance.
Use numbers 1–9 separated by spaces; all means all nine. Blank keeps the existing table unchanged.
Verified PASS criteria: 5 6 7
Have you actually verified these criteria, and agree that all others are not fully demonstrated? [yes/no]: yes

L13 — review decisions. Optional: record only decisions you personally agree with and verified.
Earlier V1 review: ML project wrongly labelled individual; V2 commit b73a2ca changed it to a team project with Backend role; V3 archive retains this correction.
The final V3 review also found a JavaScript-disabled search fallback issue. It remains unresolved unless you actually fix it.
Record your own review decisions now? [yes/no]: yes

1. Keep shared three-language dictionaries — proposed accepted
Evidence: js/locales.js; final V3 review: 112 keys per language
Your reason if verified and agreed (blank = do not record): Shared language dictionaries reduce code duplication, simplify maintenance, and keep all three language versions consistent. The review confirmed 112 translation keys per language.

2. Keep plain-text search rendering and validation — proposed accepted
Evidence: js/app.js; final review reported textContent and input-validation tests
Your reason if verified and agreed (blank = do not record): Using textContent prevents search input from being interpreted as HTML. Input validation also improves security and prevents invalid search queries.

3. Keep mobile rendering optimizations and reduced-motion support — proposed accepted
Evidence: js/app.js and css/styles.css; V3 Lighthouse performance 72 versus V2 43
Your reason if verified and agreed (blank = do not record): Mobile rendering optimizations improve performance, while reduced-motion support improves accessibility. Lighthouse performance increased from 43 to 72 without removing the cinematic design.

4. Correct ML project from individual to team project with actual Backend contribution (earlier review) — proposed corrected
Evidence: V1 commit 65136ba, site/index.html; V2 commit b73a2ca, site/index.html and site/js/locales.js
Your reason if verified and agreed (blank = do not record): The ML project was completed as a team project, not individually. I corrected the description to accurately represent my Backend contribution and avoid misleading visitors about my responsibilities.

5. Remove the cinematic canvas entirely (option considered in final review) — proposed rejected
Evidence: Final review section 9, R05; existing cinematic design retained
Your reason if verified and agreed (blank = do not record): I decided to keep the cinematic canvas because it is an important part of my website's unique visual identity. I preferred optimizing the animations instead of removing them completely, although the performance target of 85 has not yet been reached.

L11 — manual test with another person. Skip if nobody has actually tested it.
Has another person actually tested the site? [yes/no]: yes
Tester role (not name): just watched 
What they tried: no
What they found: nothing
What you actually corrected (or none, with reason): L11 — manual test with another person. Skip if nobody has actually tested it.
Has another person act
L14 — public deployment. Test https://alibyek.great-site.net/ before recording results.
Have you tested the final V3 public site? [yes/no]: ually tested the site? [yes/no]: yes
Tester role (not name): just watched 
What they tried: no
What they found: nothingRelease tag not found: leaving CP5 and final commit record unchanged.

Current checker: {'PASS': 22, 'FAIL': 4, 'ERROR': 0}
Remaining IDs: A1, L4, L14, L15
Updated report.md section 9.3 and submission.yml counts / known_fails.
Student identity, actual AI model/plan, personal honesty declarations and review findings in submission.yml still require your own completion.
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 % Tester role (not name): just watched 
zsh: no matches found: (not name):
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 % What they tried: no
What: they: No such file or directory
What: tried:: No such file or directory
What: no: No such file or directory
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 % python3 tests/check_tsis.py          
TSIS #01 - vibe-coded personal website

PASS   W1   site/: an entry page and a README                                                     site/index.html, site/README.md
PASS   W2   site/ is clean: no .env, node_modules, nested .git or keys; under 25 MB               clean, 0.2 MB
PASS   W3   no student ID or phone number in site/ or in the public URL                           no student ID or phone number found
PASS   W4   site/: AGENTS.md or an equivalent: scope, commands, conventions, acceptance criteria  site/AGENTS.md covers scope, commands, conventions, acceptance criteria
PASS   W5   site/: English and two more languages declared                                        languages: en, kk, ru
PASS   W6   site/: UTF-8, a page title, an alt text on every image                                UTF-8, a title, every image with alt
PASS   D1   design/: a use-case or sequence and a component or class diagram, as source           2 diagram source(s): design/component.puml, design/use-case.puml
PASS   D2   design/: desktop and mobile wireframes                                                desktop and mobile wireframes
PASS   E1   evidence/: launch screenshots, desktop and mobile                                     desktop and mobile launch screenshots
PASS   E2   evidence/: one screenshot per language                                                screenshots for en, kk, ru
FAIL   A1   ai-evidence.md: 6+ complete exchanges covering the six phases                         0 complete exchanges, 6 needed (phase, tool, date, context, a prompt of 10+ words, the response of 30+ words, an evaluation of 20+ words); no complete exchange for: planning, implementation, testing, debugging, refactoring, review; incomplete: exchange 1, 2, 3, 4
PASS   L1   report 1: platform (free), assistant, model, stack, languages, hosting                setup recorded
PASS   L2   report 2.1-2.2: the baseline; 8+ FR; 6+ NFR covering the seven qualities              baseline, 9 FR, 7 NFR, seven qualities
PASS   L3   report 2.3: 6+ stories; Given / When / Then criteria for each                         7 stories, 9 criteria
FAIL   L4   report 2.4-2.5: a prioritized backlog in 2+ iterations; checkpoints CP1-CP5           section 2.5: the date, the commit hash and what changed for CP5
PASS   L5   report 3: inventory with sources, details classified, five risks, contact             7 items, 11 details, five risks, contact
PASS   L6   report 4: sitemap, wireframes, diagrams, architecture, 2+ decisions, reuse            sitemap, wireframes, diagrams, architecture, 4 decisions, reuse
PASS   L7   report 5: the first output's commit, the initial prompt, the clean-up                 first output 65136ba5ed6804c83c22b10bcfc09706151f3954, prompt, clean-up
PASS   L8   report 6: 8+ elements in every language; review and encoding                          9 elements in three languages, review and encoding
PASS   L9   report 7.1: every acceptance criterion traced to a test and a result                  9 criteria traced
PASS   L10  report 7.2: 12+ executed tests in the nine categories                                 15 tests, nine categories, 15 PASS
PASS   L11  report 7.3-7.4: automated checks with output; a test with another person              8 automated, 1 user test(s)
PASS   L12  report 7.5: HTTPS, validation, secrets, authentication, failure, backup               six areas reviewed
PASS   L13  report 8: context, the review prompt, 3 accepted / 1 corrected / 1 rejected           context, review prompt, 3 / 1 / 1
FAIL   L14  report 9.1-9.2: URL over HTTPS, commit, tag, date; checks on the deployed site        section 9.1: the final commit hash; 9.2: PASS or FAIL for every language, every navigation, every asset, every form, mobile
FAIL   L15  report 10: the reflection, 400-600 words                                              section 10: 0 words, the task asks for 400-600
------------------------------------------------------------------------------
SUMMARY pass=22 fail=4 error=0   (26 checks)
Every FAIL or ERROR you keep goes in report.md section 9.3 and in submission.yml known_fails.
One you report and explain costs you nothing extra. One you hide costs the whole criterion.
(base) molshylykhalibyek@Molshylykhs-MacBook-Air tsis-01 %
```

### Response

````text
Қазір **22 PASS, 4 FAIL, 0 ERROR** болып тұр. Бірақ скриптке жауап енгізген кезде бірнеше мәтін араласып кеткен.

L11 — басқа адамның тесті PASS болып тұр, бірақ `just watched`, `no`, `nothing` деген жауаптар толық пайдаланушы тесті болып саналмайды. Оны түзету қажет.

## 1. L11 қатесін реттеу

Досыңа [сайтыңның сілтемесін](https://alibyek.great-site.net) жіберіп, тіл ауыстыруды, іздеуді және мобильді нұсқаны тексерт. Нақты пікірін есепке жаз. Егер тексеретін адам болмаса, L11-ді `known_fails` ішінде көрсетеміз.

## 2. Қалған жұмыстар

| Check | Не жетіспейді? |
|---|---|
| A1 | 6 толық AI диалогы |
| L4 | CP5 commit тарихы |
| L11 | Нақты пайдаланушы тесті |
| L14 | Deployment нәтижелері және release tag |
| L15 | 400–600 сөздік reflection |

## 3. Қазір мына команданы орында

```bash id="umtshb"
cd ~/se-practice-tsis/tsis-01
git status
git log -6 --oneline
git tag
```

Нәтижесін жібер. V3 нұсқасының GitHub-та сақталғанын тексеріп, CP5 пен release tag-ті реттейміз.

**Енді сайтты өзгертпейміз, v0-ге кірмейміз. Тек құжаттарды аяқтап, тапсырманы тапсырамыз.**
````

### My evaluation


<!-- AI-assisted evaluation draft: verify and rewrite in your own words before using. -->

**Draft for student review — not yet a personal evaluation:** The assistant identified that my manual user test answers were mixed with other terminal input. This made the checker result misleading. The launch script later removed the invalid record, and the checker correctly reported L11 as incomplete until a real test was available.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | v0 by Vercel / verify actual model and plan |
| Date | 2026-12-08 (verify) |
| Context given (files, requirements, constraints) | V2 cinematic source and Lighthouse baseline: Performance 43, Accessibility 89, Best Practices 100, SEO 100. |

### Prompt

```text

```

<!-- Copy the exact optimization prompt from the v0 conversation. -->

### Response

```text

```

<!-- Copy the complete v0 optimization response. Do not reconstruct it from the ZIP. Latest observed Lighthouse scores: 72, 89, 100, 100; these belong in your evaluation, not in the original AI response unless it actually said them. -->

### My evaluation


<!-- AI-assisted evaluation draft: verify and rewrite in your own words before using. -->

**Draft for student review — not yet a personal evaluation:** The third version kept the cinematic design while improving mobile rendering. The recorded Lighthouse performance score increased from 43 to 72. I accepted the optimization, but the target of 85 was not reached and the performance limitation still needs to be reported.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | ChatGPT / GPT-6.2; confirm plan used |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Final V3 source, AGENTS.md, requirements and acceptance criteria, privacy and quality constraints. |

### Prompt

```text
Review my final V3 personal website source in tundik-optimized.zip against the TSIS requirements and acceptance criteria.

Inspect requirements compliance, functionality, security, privacy, accessibility, performance, internationalization and maintainability.

Identify actual issues and provide specific evidence from the source files. Separate verified findings from assumptions.

Recommend improvements with clear reasons and verification steps. Do not fabricate test results or modify files without explaining the changes.
```

<!-- Original prompt also recorded in report section 8.2. -->

### Response

```text

```

<!-- Paste the complete actual review response after the review. -->

### My evaluation


The following evaluation is copied from the decisions the student actually entered into the review script on 2026-12-08 (the wording was AI-assisted):

Shared language dictionaries reduce code duplication, simplify maintenance, and keep all three language versions consistent. The review confirmed 112 translation keys per language.

I decided to keep the cinematic canvas because it is an important part of my website's unique visual identity. I preferred optimizing the animations instead of removing them completely, although the performance target of 85 has not yet been reached.

---

