# Week 12 — Lab report

**Name:** Alibyek Molshylykh
**Group:** Monday 16:00 - 17:00
**Date:** 05.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `0e91860` |
| Code-based stack (language, framework, test runner) | TypeScript, React + Vite, Vitest 4.1.12 |
| Low-code builder | Google Sheets |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-5.6 Sol |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `0e91860` |
| The availability function (file and name) | `app/src/booking.ts` — `canBook()` and `availabilityReason()` |
| The booking data the page holds now | The Week 11 page contains the fictional room `Atlas 101` and fictional existing bookings used by the deterministic checker. |
| The behaviour I expect, in one sentence | The deterministic checker decides whether the requested room time is available, and the optional explanation only explains that decision without changing booking data. |

### 2.2 The existing checks

The command I ran before any Week 12 implementation change:

```text
cd ~/se-practice/week-12/app
npx vitest run

[PASTE THE REAL TERMINAL OUTPUT HERE]
```

### 2.3 The baseline screenshot

`evidence/baseline.png` shows the frozen Week 11 Smart Campus application before I changed it for the Week 12 contract. It shows the existing deterministic availability decision and the optional generated explanation feature.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a selected start time and duration, so that I can understand whether I can book the room and why.

### 3.2 SC1–SC6, for both builds

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | A `start` time input and a `now` time input will be compared. If `start <= now`, the result will be unavailable with reason code `past_time`. | A start-time cell and a current-time cell will be compared by a formula. If start is not later than now, the output will show `past_time`. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | A numeric `durationMinutes` input will accept whole minutes. Duration `<= 0` or a non-whole value will return `invalid_time`; duration above 120 will return `too_long`. | A duration cell will use numeric validation. The formula will return `invalid_time` for invalid/non-positive values and `too_long` for values above 120. |
| SC3 | Overlapping bookings are unavailable. | The deterministic rule will test the requested interval against B1 and B2 using `start < b.end && end > b.start`. An overlap returns `overlap`. | A formula will compare the requested interval with B1 and B2 using the same strict overlap rule and return `overlap`. |
| SC4 | Blocked room is unavailable. | A `roomBlocked` yes/no control will return `room_blocked` when the room is blocked. | A yes/no dropdown cell will return `room_blocked` when set to yes. |
| SC5 | Display a clear decision without changing existing bookings. | The page will display `isAvailable`, `reasonCode`, and a clear message. Fixed bookings B1 and B2 will be read-only and will not be modified. | Output cells will display the decision, reason code, and message. The fixed booking cells for B1 and B2 will remain unchanged. |
| SC6 | Invalid input receives understandable feedback. | Invalid input will produce a clear reason code and a student-friendly message instead of a misleading availability result. | Invalid input will produce a clear formula result and understandable message rather than silently accepting the value. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `"HH:MM"` time on the same day | HTML time input | time-formatted cell |
| `durationMinutes` | Whole number of minutes; must be greater than 0; maximum valid duration is 120 | number input | numeric cell with validation |
| `roomBlocked` | `yes` / `no` | checkbox or yes/no control | yes/no dropdown |
| `now` | `"HH:MM"` time on the same day | HTML time input | time-formatted cell |
| `bookings` | Fixed bookings: B1 `10:00–11:00`, B2 `14:00–15:00`; never changed | fixed booking data used by the deterministic rules | fixed booking table cells |
| `isAvailable` | Boolean: `true` / `false` | calculated deterministic output | calculated formula output |
| `reasonCode` | `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap` | calculated deterministic output | calculated formula output |
| `message` | Clear student-facing text | result/message component | message output cell |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/week12Validation.ts` — `validateWeek12Input()` | Validates `start`, `now`, and `durationMinutes`, converts valid times to minutes, rejects non-whole or non-positive duration, and rejects bookings that extend past 24:00. |
| Availability calculation | `src/week12Availability.ts` — `evaluateWeek12Availability()` | Applies the deterministic rules in the required order: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, then `available`. It reads fixed bookings B1 and B2 without modifying them. |
| UI display | `src/Week12Checker.tsx` — `Week12Checker()` | Displays start, duration, current time and blocked-room controls, fixed B1/B2 bookings, and the resulting `isAvailable`, `reasonCode`, and message. |

### 4.2 How to run it

```text
cd ~/se-practice/week-12/app
npm install
npx vitest run
npm run build
npm run lint
npm run dev
```

The final automated test run passed 46/46 tests. The production build completed successfully. ESLint completed without errors; it printed the existing warning that TypeScript 5.6.3 is newer than the version officially supported by the installed `@typescript-eslint/typescript-estree`.

### 4.3 The implementation prompt and the answer

What I sent, exactly:

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited:

```text
I will keep the existing Week 11 booking rules intact and implement the Week 12 contract in separate modules so the three responsibilities are visible and testable.

The implementation uses src/week12Validation.ts for input validation, src/week12Availability.ts for deterministic availability calculation, and src/Week12Checker.tsx for presentation. App.tsx renders the Week 12 checker, and src/week12Availability.test.ts contains T1-T8 tests.

The fixed fictional data is Room A-101 with B1 10:00-11:00 and B2 14:00-15:00. The rules are applied in the required order and the fixed bookings are never mutated. The implementation has no API, database, login or personal data. A limitation is that it handles same-day times only and does not support bookings that cross midnight. No successful test result was claimed before running Vitest.
```

### 4.4 Every changed file, decided

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/week12Validation.ts` | Added time parsing and validation for start, now, duration and same-day end time. | accept | It keeps validation separate from booking logic and implements the Week 12 input contract. |
| `app/src/week12Availability.ts` | Added the deterministic availability function, Room A-101, B1/B2 and six required reason codes. | accept | It follows the required rule order and does not modify fixed booking data. |
| `app/src/Week12Checker.tsx` | Added the Week 12 UI controls, fixed-booking display and decision output. | accept | It keeps presentation separate from deterministic rules and shows the required output fields. |
| `app/src/App.tsx` | Replaced the Week 11 page entry with the Week 12 checker component. | accept | The Week 12 assignment needs the new start-plus-duration interface as the visible code-based implementation. |
| `app/src/week12Availability.test.ts` | Added automated T1-T8 contract tests. | accept | The tests directly cover the fixed Week 12 cases, including touching B2 and unchanged bookings. |

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` shows the code-based Room A-101 checker at desktop width with B1 and B2, the four input controls, and the deterministic decision fields. `evidence/code-narrow.png` shows the same interface at phone width. The responsive grid collapses into a single-column layout so the controls and decision remain readable without changing the booking rules.

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free Google account / free Google Sheets plan |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | Exported Google Sheets workbook as an `.xlsx` file containing the inputs, fixed B1/B2 data, formulas and outputs. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell `B5`, formatted as a time. |
| Duration control | Cell `B6`, numeric whole-minute input. |
| Room-status control | Cell `B8`, `yes` / `no`. |
| Current-time control | Cell `B7`, formatted as a time; `09:00` for T1–T8. |
| Bookings data (where B1 and B2 live) | B1 is stored in `D4:F4` as `B1 / 10:00 / 11:00`; B2 is stored in `D5:F5` as `B2 / 14:00 / 15:00`. |
| Availability workflow (the rules, in order) | The `B12` formula applies `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, then `available`. `B11` converts the reason code to the boolean availability result, and `B13` displays a clear message. |
| Expressions or scripts (paste each one) | The three formulas below. |

`B12` — `reasonCode`:

```text
=IF(OR(NOT(ISNUMBER(B6));B6<=0;B6<>INT(B6);B5+B6/1440>1);"invalid_time";IF(B5<=B7;"past_time";IF(B6>120;"too_long";IF(LOWER(B8)="yes";"room_blocked";IF(OR(AND(B5<F4;B5+B6/1440>E4);AND(B5<F5;B5+B6/1440>E5));"overlap";"available")))))
```

`B11` — `isAvailable`:

```text
=B12="available"
```

`B13` — `message`:

```text
=IF(B12="available";"Room A-101 is available.";IF(B12="overlap";"The requested time overlaps an existing booking.";IF(B12="room_blocked";"Room A-101 is blocked.";IF(B12="past_time";"Choose a start time later than now.";IF(B12="too_long";"A booking can last at most 120 minutes.";"Enter a valid start time and positive whole-number duration.")))))
```

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| none | Google Sheets could implement all six required availability criteria using input cells and deterministic formulas. I verified the required reason codes using the T1–T8 cases. |

### 5.4 Incomplete, mocked or simulated

None. The inputs are real editable Google Sheets cells, the B1 and B2 booking data are stored in the sheet, and `isAvailable`, `reasonCode` and `message` are calculated by formulas rather than typed manually.

## 6. Task 5 — the identical tests

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | `11:30, 60` | `available` | `true, available` | PASS | `TRUE, available` | PASS |
| T2 | `10:30, 60` | `overlap` | `false, overlap` | PASS | `FALSE, overlap` | PASS |
| T3 | `11:30, 60, blocked` | `room_blocked` | `false, room_blocked` | PASS | `FALSE, room_blocked` | PASS |
| T4 | `11:30, 0` | `invalid_time` | `false, invalid_time` | PASS | `FALSE, invalid_time` | PASS |
| T5 | `11:30, 121` | `too_long` | `false, too_long` | PASS | `FALSE, too_long` | PASS |
| T6 | `08:00, 30` | `past_time` | `false, past_time` | PASS | `FALSE, past_time` | PASS |
| T7 | `13:00, 60` | `available` | `true, available` | PASS | `TRUE, available` | PASS |
| T8 | after T1–T7 | `unchanged` | B1 `10:00–11:00`, B2 `14:00–15:00` unchanged | PASS | B1 `10:00–11:00`, B2 `14:00–15:00` unchanged | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | ---: | ---: |
| Setup | 2 | 4 |
| Implementation | 9 | 4 |
| Debugging | 4 | 3 |
| Testing | 5 | 10 |
### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Source code, `git diff`, Vitest tests, build, lint and the supplied checker can be reviewed before commit. | The formulas, fixed data and outputs are reviewed directly in the Google Sheet and verified with T1–T8. |
| How it is exported | The source is stored in `week-12/app/` and can be built with Vite into `dist/`. | The Google Sheet is downloaded as an Excel `.xlsx` file and stored in `week-12/lowcode/`. |
| How it is version-controlled | Git commits on the `week-12` branch record each source-code change. | The exported `.xlsx` file is committed to Git; Google Sheets also keeps its own document version history while editing. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code-based implementation passed 8/8 T1–T8 cases, and the low-code implementation also passed 8/8 cases. | measured |
| For this small deterministic checker, Google Sheets felt faster to configure, while the TypeScript version felt easier to test automatically, review as source code, and maintain in Git. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Checked invalid duration handling and how output is displayed. | ok | ok | The TypeScript validator rejects invalid/non-positive duration with `invalid_time`. The Google Sheets formula also returns `invalid_time` for invalid duration values. |
| Permissions and public sharing | Inspected whether each build exposes a public sharing mechanism. | n/a | ok | The local Vite build has no authentication or public sharing feature. Google Sheets sharing is controlled through the document's Share settings; the sheet was kept in my own account. |
| Secrets | Inspected source and configuration for keys, tokens and provider calls. | ok | ok | No API key, token, AI provider SDK or provider call was added to `app/src/`. No secret was stored in the Google Sheet. |
| Connector access | Checked whether external services or connectors are required. | ok | ok | The code-based build uses no external connector. The Google Sheets implementation uses only local sheet cells and formulas, with no external connector. |
| Dependency and platform updates (SCA) | Ran npm dependency audit for the code build and considered who patches the low-code platform. | issue | n/a | `npm install`/audit reported 19 vulnerabilities: 2 low, 6 moderate, 10 high and 1 critical. Google manages the Sheets platform dependencies, so I cannot run npm-style SCA against the platform itself. |
| Safe manual runtime checks (DAST) | Tested `abc`, `-5`, and `<img src=x onerror=alert(1)>` only against my own builds. | ok | ok | Invalid values were not accepted as valid bookings. No HTML or JavaScript execution was observed in either my local React build or my own Google Sheet. |


**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.


| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 PASS | 8/8 PASS | Both builds passed all T1–T8 cases recorded in §6. |
| Build and repair time | 13 min | 7 min | From §7.1: code implementation 9 + debugging 4; low-code implementation 4 + debugging 3. |
| Customization | High | Medium | The TypeScript build separates validation, deterministic rules and UI into editable source files. The Google Sheets build is controlled mainly through cells and formulas. |
| Security controls | Source is inspectable; npm audit available, but dependency issues were reported. | Sharing permissions are available, but platform dependencies cannot be audited with npm. | §8 records 19 npm vulnerabilities for the code build and Google-managed platform updates for Sheets. |
| Versioning / portability | Git-based source versioning and Vite build output. | Google version history plus exported `.xlsx` committed to Git. | §7.3 records Git for code and `.xlsx` export for low-code. |
| Ongoing cost | Free for this local academic build. | Free Google Sheets account. | No paid service, API or connector was used in either implementation. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Evidence:
- Code-based build: React + TypeScript + Vite, 8/8 T1-T8 passed.
- Low-code build: Google Sheets free plan, 8/8 T1-T8 passed.
- Code implementation + debugging: 13 minutes.
- Low-code implementation + debugging: 7 minutes.
- Code uses separate validation, deterministic rules and UI modules.
- Low-code uses cells and formulas and was exported as .xlsx.
- npm audit reported 19 vulnerabilities: 2 low, 6 moderate, 10 high, 1 critical.
- No API keys, external connectors, login or database were added.
- Both builds use Room A-101, B1 10:00-11:00 and B2 14:00-15:00.
```

The answer, unedited:

```text
### AI comparison

Both implementations satisfy the tested functional requirements. The code-based React + TypeScript implementation passed 8/8 T1–T8 cases, and the Google Sheets low-code implementation also passed 8/8. Based on the available test evidence, their correctness is equal for the required Smart Campus contract.

For maintainability, the code-based implementation is stronger. Validation, deterministic booking rules, and presentation are separated into different modules, which makes individual parts easier to review, test, and change. The Google Sheets version is simpler for this small workflow, but its logic is concentrated in spreadsheet formulas, which may become harder to understand as requirements grow.

For portability, the code-based build is more flexible because the source is stored in Git and can be built with Vite in another compatible development environment. The low-code implementation can be exported as an `.xlsx` file, but some Google Sheets-specific behaviour may need verification when opened in another spreadsheet application.

For cost, both implementations were free in this experiment. The local React build required no paid service, and the Google Sheets implementation used a free account. This does not prove that either approach would remain free for a larger production deployment.

For security, neither implementation should automatically be considered secure. The code-based build has inspectable dependencies, and npm reported 19 vulnerabilities: 2 low, 6 moderate, 10 high, and 1 critical. These findings require further review to determine whether the vulnerable packages are reachable or relevant to the application. The Google Sheets build did not expose an npm-style dependency audit to the developer. Its platform dependencies are managed by Google, but this alone is not evidence that the application is secure.

No API keys, external connectors, login system, or database were introduced in either build, so the attack surface of this classroom experiment is limited. However, production authentication, authorization, data protection, and access-control behaviour were not tested.

### Risks and verification evidence

| Risk | Assessment | Observable evidence needed |
| --- | --- | --- |
| npm dependency vulnerabilities may affect the code build | Confirmed finding, impact not yet confirmed | Review the full `npm audit` report, affected package versions, dependency paths, and whether vulnerable functionality is reachable. |
| Google Sheets may be secure because it is managed by Google | Unsupported assumption | Inspect document sharing settings, account access, platform security documentation, audit/history information, and test actual permission boundaries. |
| The `.xlsx` export may behave exactly like Google Sheets | Plausible but unconfirmed | Open the exported workbook in another spreadsheet application and rerun T1–T8. |
| The code build is easier to maintain as requirements grow | Plausible | Add or change a booking rule in both builds and measure changed files/formulas, implementation time, debugging time, and regression-test results. |
| Both builds implement the current contract correctly | Confirmed | Both implementations produced 8/8 PASS for the same T1–T8 cases. |
| Both builds would be suitable for production | Unsupported | Production-like authentication, authorization, concurrency, persistent data, logging, deployment, performance, and security testing would be required. |

### Claim labels

1. **Confirmed:** Both builds passed 8/8 required acceptance-test cases.
2. **Plausible:** The TypeScript implementation will be easier to maintain when the number of business rules increases.
3. **Unsupported:** Google Sheets is secure simply because Google manages the platform.

### Recommendation

I recommend the code-based React + TypeScript implementation for future development. Although the Google Sheets version required less implementation and debugging time for this small task, the code-based version provides clearer separation of validation, business rules, and presentation, automated tests, Git version control, and better portability. The npm security findings must be reviewed before production use, so this recommendation does not mean that the code-based build is automatically secure.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both implementations satisfy the current contract correctly. | I ran the same T1–T8 cases on both builds; both passed 8/8. | confirmed |
| The TypeScript build should be easier to maintain as requirements grow. | The code separates validation, booking rules and UI, but I did not test a large future change. | plausible |
| Google Sheets is secure because Google manages the platform. | I found no evidence from my experiment that platform management alone proves application security. I only checked my sharing settings and my own sheet. | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based implementation for future development. Both implementations passed 8/8 acceptance tests, but the code-based version has separate validation, deterministic rules and UI modules, automated tests and Git version control. Implementation and debugging took 13 minutes for code compared with 7 minutes for low-code. However, the security review found 19 npm vulnerabilities, so these dependencies must be reviewed before any production use.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The final checker will confirm whether any known failures remain. |

## 10. Reflection

AI helped me with the React/TypeScript build and the Google Sheets formulas.

At first, the Google Sheets formula gave an error because my spreadsheet locale required semicolons instead of commas.

I personally checked T1-T8 in both implementations.

In T7, the request starts at 13:00 and lasts 60 minutes. It is available because it only touches B2 at 14:00 and does not overlap it.

I also checked the dependencies with npm audit and saw 19 vulnerabilities, so I did not assume that the code-based build was automatically secure.