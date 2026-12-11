# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Booking Availability Checker — checks whether a fictional room can accept a requested booking. |
| The feature (one line) | Check availability for Room A-101 using start/end minutes, current time, blocked status and two fixed bookings. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | `b93d180` |
| Code-based stack (language, framework) | Python 3, standard library, `unittest` |
| Low-code platform and plan | Google Sheets — free Google account |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-5.6 Sol |
| Environment (OS, browser, editor, runtime versions) | macOS, Google Chrome, VS Code, Python 3.14.6 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The user is a student or staff member who wants to know whether a fictional room can accept a requested booking before attempting to reserve it. The problem is that a request can be invalid, start in the past, last too long, conflict with another booking, or target a blocked room. The feature provides one deterministic availability decision using the same rules in both the Python and Google Sheets implementations.

For this SIS, the feature uses Room A-101 with two fixed fictional bookings: B1 from minute 600 to 660 (10:00–11:00) and B2 from minute 840 to 900 (14:00–15:00). The user supplies the requested start minute, end minute, current-time minute and blocked-room status. The implementation returns whether the room is available, a reason code and a readable message.

In scope are same-day minute values from 0 to 1440, a maximum duration of 120 minutes, future-time checking, room blocking, overlap detection, invalid input feedback and repeated deterministic evaluation. Out of scope are authentication, real student data, payments, databases, multi-day bookings, time zones, notifications and production deployment. Both implementations must use identical inputs, outputs, fixed data and decision rules.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid future request that does not overlap B1 or B2 returns `available`. | normal | Run T1 and compare `isAvailable`, `reasonCode` and message with the expected result. |
| AC2 | A request that overlaps either fixed booking returns `overlap` and is unavailable. | failure | Run T2 against B1 and verify the overlap result. |
| AC3 | A booking lasting exactly 120 minutes is allowed when all other rules pass, while a request longer than 120 minutes is rejected. | normal | Run the boundary cases T3 and T5. |
| AC4 | Touching an existing booking endpoint is not overlap; a request ending exactly when B2 starts may be available. | normal | Run T4 and verify the request ending at minute 840 is available. |
| AC5 | Wrong-type, non-integer, reversed or out-of-range time input returns `invalid_input` instead of raising an exception. | invalid input | Run T5 and inspect the returned reason and message. |
| AC6 | A blocked room or a request at/past `now` returns a clear unavailable result, and repeated checks do not mutate the fixed bookings. | failure | Run T6–T8 and compare the fixed bookings before and after. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `start`: integer minute 0–1439; `end`: integer minute 1–1440; `now`: integer minute 0–1440; `blocked`: boolean. Fixed bookings are B1 `(600,660)` and B2 `(840,900)`. |
| Outputs | `isAvailable`: boolean; `reasonCode`: `available`, `invalid_input`, `past_time`, `too_long`, `room_blocked`, or `overlap`; `message`: readable explanation. |
| Rules | Validate input first. Require `0 <= start < end <= 1440`. Require `start > now`. Duration `end-start` must be at most 120. A blocked room is unavailable. Overlap exists when `start < booked_end` and `end > booked_start`. Fixed bookings are never modified. |
| Error feedback | Invalid input returns `isAvailable=false`, `reasonCode=invalid_input` and an explanatory message rather than raising an exception. Other failures return their specific reason code and message. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `start=690, end=750, now=540, blocked=false` | `true, available` |
| 2 | `start=630, end=690, now=540, blocked=false` | `false, overlap` |
| 3 | `start="700", end=760, now=540, blocked=false` | `false, invalid_input` |

---


## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

These eight cases were defined before either SIS 06 implementation was built.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `start=690, end=750, now=540, blocked=false` | `true, available` | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T2 | normal | `start=630, end=690, now=540, blocked=false` | `false, overlap` | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T3 | boundary | `start=660, end=780, now=540, blocked=false` | `true, available` — exactly 120 minutes | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T4 | boundary | `start=780, end=840, now=540, blocked=false` | `true, available` — touches B2 at 840 | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T5 | invalid | `start="700", end=760, now=540, blocked=false` | `false, invalid_input` with clear feedback | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T6 | repeated | Run T1 twice using the same fixed bookings | Both runs return `true, available`; B1/B2 remain unchanged | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T7 | error | `start=690, end=750, now=540, blocked=true` | `false, room_blocked` with clear message | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |
| T8 | error | `start=540, end=600, now=540, blocked=false` | `false, past_time` with clear message | Not run yet — SIS 06 implementation not built | NOT RUN | Not run yet — low-code implementation not built | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
