# SIS #05 — Report

**Name:** Alibyek Molshylykh
**Group:** Monday 16:00 - 19:00
**Date:** 05.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Booking Availability Checker — checks whether a requested booking can be accepted under deterministic booking rules. |
| Language and stack | Python 3, `unittest` |
| Where it comes from (my own / Smart Campus / other: say what) | my own — copied unchanged from my Week 05 project |
| Baseline commit — the project brought in unchanged (§3 of the README) | `2baf538` |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-5.6 Sol |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/booking.py` — contains the booking availability logic exposed through `can_book(...)`. |
| Modules | `project/booking.py` — deterministic booking rules; `project/original/booking_v1.py` — original earlier version kept for reference. |
| Dependencies (and where they are declared) | Python standard library only. There is no `requirements.txt`, `pyproject.toml`, or other dependency declaration file in the baseline project. |
| Tests | `project/test_booking.py` — unit tests for booking validation, duration, blocked-room, overlap, boundary, and valid-booking behaviour. |
| Build / run scripts | No dedicated build or run script exists. The project is checked directly with Python and `unittest`. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest -v` | test | yes | pass | Baseline test suite ran 21 tests successfully. |
| `python -m py_compile booking.py test_booking.py` | build | yes | pass | Both Python files compile without syntax errors. |
| `python booking.py` | run | yes | pass | The module can be executed by Python, although the baseline has no dedicated CLI or user interface. |
| `ruff check .` | lint | no | missing | No lint tool or lint configuration is declared in the baseline project. |

### 2.3 Baseline output

The **real** output of the baseline test run:

```text
python -m unittest -v 2>&1 | tee ../evidence/baseline-tests.txt
test_between_two_bookings (test_booking.BookingTests.test_between_two_bookings) ... ok
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_contains_existing_booking (test_booking.BookingTests.test_contains_existing_booking) ... ok
test_empty_existing (test_booking.BookingTests.test_empty_existing) ... ok
test_end_after_midnight (test_booking.BookingTests.test_end_after_midnight) ... ok
test_end_at_midnight (test_booking.BookingTests.test_end_at_midnight) ... ok
test_exactly_two_hours_is_allowed (test_booking.BookingTests.test_exactly_two_hours_is_allowed) ... ok
test_existing_remains_unchanged (test_booking.BookingTests.test_existing_remains_unchanged) ... ok
test_identical_booking (test_booking.BookingTests.test_identical_booking) ... ok
test_inside_existing_booking (test_booking.BookingTests.test_inside_existing_booking) ... ok
test_one_minute_booking (test_booking.BookingTests.test_one_minute_booking) ... ok
test_over_two_hours_is_rejected (test_booking.BookingTests.test_over_two_hours_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_overlap_second_booking (test_booking.BookingTests.test_overlap_second_booking) ... ok
test_reversed_time (test_booking.BookingTests.test_reversed_time) ... ok
test_start_in_past (test_booking.BookingTests.test_start_in_past) ... ok
test_start_one_minute_after_now (test_booking.BookingTests.test_start_one_minute_after_now) ... ok
test_starts_now_is_rejected (test_booking.BookingTests.test_starts_now_is_rejected) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_existing_start (test_booking.BookingTests.test_touching_existing_start) ... ok
test_zero_duration (test_booking.BookingTests.test_zero_duration) ... ok

----------------------------------------------------------------------
Ran 21 tests in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The project has no dependency or environment declaration, so a new agent has no explicit record of the expected Python environment. | Repository map: no `requirements.txt`, `pyproject.toml`, or equivalent file exists in `project/`. | fact |
| 2 | The project has no configured lint or static-analysis command, so style and some quality problems are not automatically checked. | `ruff check .` is not part of the project setup and no lint configuration exists in `project/`. | fact |
| 3 | The project has no agent-specific operating instructions explaining safe commands, architecture, conventions, or forbidden actions. | There is no `project/AGENTS.md` in the unchanged baseline. | fact |
| 4 | There is no dedicated user-facing run script or CLI that demonstrates the booking decision from input to output. | Repository map contains the booking module and tests but no separate CLI or application entry-point file. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A booking must start later than `now`; a booking in the past or at the current time must be rejected. | Run `python -m unittest -v` and verify the corresponding time-validation tests pass. |
| AC2 | A booking must have a valid interval within the day and its duration must not exceed 120 minutes. | Run `python -m unittest -v` and verify duration and boundary tests pass. |
| AC3 | A blocked room must not accept a new booking. | Run the blocked-room unit test in `test_booking.py`. |
| AC4 | A requested booking must be rejected when it overlaps an existing active booking, while touching endpoints remains allowed. | Run the overlap and boundary-touching tests in `test_booking.py`. |
| AC5 | All existing baseline behaviour must remain green after repository-readiness or risk-mitigation changes. | Run the full `python -m unittest -v` suite and require all 21 baseline tests to pass. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | `not sure, I pasted it` |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `# Purpose` |
| Architecture | `# Architecture` |
| Setup | `# Setup` |
| Safe commands | `# Safe commands` |
| Coding conventions | `# Coding conventions` |
| Test expectations | `# Test expectations` |
| Forbidden actions | `# Forbidden actions` |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The booking rules are concentrated in `project/booking.py` inside the `can_book()` function. Several validation and availability conditions are evaluated in one function, so adding many more independent booking policies in the future could make that function harder to change and review.

### 4.2 The pattern I evaluated

I evaluated the Strategy pattern. Each booking rule or policy could be represented by a separate strategy and evaluated through a common interface. This could be useful if the application later supports different booking policies for different rooms or organisations. For the current small deterministic checker, however, it would introduce more classes and indirection than the existing rules require.

### 4.3 My decision, before and after

**Decision:** not warranted

The existing implementation is small, deterministic, and already covered by 21 unit tests. Applying Strategy now would increase the number of components without solving a current source of duplication or variation. I therefore kept the production code unchanged.

Before:

```text
booking.py
└── can_book()
    ├── validates time
    ├── validates duration
    ├── checks blocked status
    └── checks overlap
```

After:

```text
booking.py
└── can_book()
    ├── validates time
    ├── validates duration
    ├── checks blocked status
    └── checks overlap
```

No source-code refactoring was applied because the additional Strategy abstraction is not justified by the current project size.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
python -m unittest -v 2>&1 | tee ../evidence/pattern-decision-tests.txt
test_between_two_bookings (test_booking.BookingTests.test_between_two_bookings) ... ok
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_contains_existing_booking (test_booking.BookingTests.test_contains_existing_booking) ... ok
test_empty_existing (test_booking.BookingTests.test_empty_existing) ... ok
test_end_after_midnight (test_booking.BookingTests.test_end_after_midnight) ... ok
test_end_at_midnight (test_booking.BookingTests.test_end_at_midnight) ... ok
test_exactly_two_hours_is_allowed (test_booking.BookingTests.test_exactly_two_hours_is_allowed) ... ok
test_existing_remains_unchanged (test_booking.BookingTests.test_existing_remains_unchanged) ... ok
test_identical_booking (test_booking.BookingTests.test_identical_booking) ... ok
test_inside_existing_booking (test_booking.BookingTests.test_inside_existing_booking) ... ok
test_one_minute_booking (test_booking.BookingTests.test_one_minute_booking) ... ok
test_over_two_hours_is_rejected (test_booking.BookingTests.test_over_two_hours_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_overlap_second_booking (test_booking.BookingTests.test_overlap_second_booking) ... ok
test_reversed_time (test_booking.BookingTests.test_reversed_time) ... ok
test_start_in_past (test_booking.BookingTests.test_start_in_past) ... ok
test_start_one_minute_after_now (test_booking.BookingTests.test_start_one_minute_after_now) ... ok
test_starts_now_is_rejected (test_booking.BookingTests.test_starts_now_is_rejected) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_existing_start (test_booking.BookingTests.test_touching_existing_start) ... ok
test_zero_duration (test_booking.BookingTests.test_zero_duration) ... ok

----------------------------------------------------------------------
Ran 21 tests in 0.000s

OK
```


---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
