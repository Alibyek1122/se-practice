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

I used ChatGPT in this chat as a read-only reviewer rather than a coding agent connected to my repository. The assistant had no direct access to modify my local files. I provided only project facts, the current test status, the file roles, and the known absence of lint, type checking and CI.

What you sent, exactly:

```text
Act as a read-only software risk reviewer for my small Python Booking Availability Checker.

Do not modify, create, delete, or rename any files. Do not propose commands that change repository contents. Do not invent successful test results.

Project facts:
- project/booking.py contains deterministic booking availability logic.
- project/test_booking.py contains 21 unit tests.
- project/original/booking_v1.py is an earlier reference version.
- project/README.md and project/AGENTS.md now exist.
- The current test suite passes 21/21 tests.
- The project uses Python 3 and no third-party dependencies.
- There is no configured lint/type checker or CI in the project.

Identify at least 5 candidate risks across at least 3 of these categories:
correctness, maintainability, security, dependency, agent operations.

For each finding:
1. give it a short title,
2. name the category,
3. explain why it may matter,
4. tell me exactly what file or read-only command I should inspect to verify it.

Do not label anything confirmed unless I verify it myself.
```

The answer, pasted unedited:

```text
Read-only review only; I am not confirming any risk yet. These are candidate findings for you to verify yourself.

F1 — Input type assumptions may be implicit
Category: correctness
Why it may matter: If can_book() assumes integer minute values without explicit type checks, unexpected values could raise errors or behave inconsistently.
Verification: nl -ba project/booking.py and inspect the function signature and validation guards.

F2 — Boundary coverage may be incomplete outside the known 21 tests
Category: correctness
Why it may matter: The current suite covers many booking cases, but unusual values such as negative minutes, non-integers, or values far beyond one day may not all be represented.
Verification: nl -ba project/test_booking.py and compare every validation branch in booking.py with a matching test.

F3 — Booking rules are concentrated in one function
Category: maintainability
Why it may matter: A single small function is fine now, but adding more independent policies later could make review and modification harder.
Verification: nl -ba project/booking.py and count how many separate rule checks are handled inside can_book().

F4 — The old implementation may confuse a coding agent
Category: agent operations
Why it may matter: project/original/booking_v1.py is another booking implementation. An agent could edit or copy the wrong file if instructions are ignored or incomplete.
Verification: find project -maxdepth 2 -type f -print and diff -u project/original/booking_v1.py project/booking.py.

F5 — No automated lint or type checking is configured
Category: maintainability
Why it may matter: Unit tests may pass while style problems, dead code, or some type-related mistakes remain undetected.
Verification: find project -maxdepth 2 \( -name 'pyproject.toml' -o -name 'setup.cfg' -o -name '.ruff.toml' -o -name 'mypy.ini' \) -print and inspect project/README.md.

F6 — No CI check protects future commits
Category: agent operations
Why it may matter: A human or coding agent could commit a change without rerunning the 21 tests because nothing automatically checks every push.
Verification: find .github project -maxdepth 3 -type f 2>/dev/null and inspect whether any workflow file exists.

F7 — Python runtime version is not pinned precisely
Category: dependency
Why it may matter: “Python 3” is broad. Behaviour may eventually differ across Python versions even though there are no third-party dependencies.
Verification: grep -n "Python" project/README.md project/AGENTS.md and check whether a precise version such as 3.12 is declared anywhere.

F8 — Security exposure is currently low, but input trust boundaries are undocumented
Category: security
Why it may matter: The project has no credentials or network service now, but future callers may treat can_book() as safe for arbitrary external input even if its accepted input types are not documented.
Verification: grep -n -E "input|type|integer|trust|validation" project/README.md project/AGENTS.md project/booking.py and inspect whether the public input contract is documented.

Suggested verification order: F1 → F4 → F5 → F6 → F7 → F8. After you inspect them, each one should be labelled confirmed, plausible, or unsupported based only on your own evidence.
```
### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `can_book()` has no explicit input type validation | correctness | `nl -ba project/booking.py` | confirmed | `booking.py` lines 1–16 immediately compare and subtract the supplied values. There are no explicit checks that `start`, `end`, and `now` are integer minute values. |
| 2 | Booking rules are concentrated in one function | maintainability | `nl -ba project/booking.py` | confirmed | `can_book()` contains time bounds, past-time, duration, blocked-room and overlap rules in one function. |
| 3 | No automated lint or type checker is configured | maintainability | `find project -maxdepth 2 \( -name 'pyproject.toml' -o -name 'setup.cfg' -o -name '.ruff.toml' -o -name 'mypy.ini' \) -print` | confirmed | The command returned no lint or type-check configuration files. |
| 4 | No CI workflow protects future changes | agent operations | `find ../.github .github project -maxdepth 3 -type f 2>/dev/null \| sort` | confirmed | No `.github/workflows` file was found. Only project source, documentation and test files were listed. |
| 5 | Python runtime version is not pinned precisely | dependency | `grep -n "Python" project/README.md project/AGENTS.md` | confirmed | Both files specify only `Python 3`; no exact runtime version is pinned. |
| 6 | Accepted input contract is not documented clearly | security | `grep -n -E "input\|type\|integer\|trust\|validation" project/README.md project/AGENTS.md project/booking.py` | confirmed | README and AGENTS describe booking validation generally, but do not document an explicit trusted input contract or accepted runtime types. |
| 7 | The old implementation may confuse an agent | agent operations | `diff -u project/original/booking_v1.py project/booking.py` and `project/AGENTS.md` | plausible | The old file exists, but the diff produced no differences and AGENTS.md explicitly says not to edit it unless requested. I did not observe an agent actually editing the wrong file. |

---

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Missing explicit runtime type validation → unexpected input reaches numeric comparisons → `can_book()` may raise an exception instead of returning a safe decision. | `project/booking.py` | `booking.py` lines 1–16 contain arithmetic/comparisons but no explicit integer-type guards. | confirmed | 2 | 3 | 6 | Add explicit input validation and a targeted regression test. | Alibyek | Add a test named with `R1`, show it fails first, apply the fix, then rerun the full suite. |
| R2 | agent operations | No CI workflow → a human or agent can commit a regression without an automatic test run → broken booking behaviour may reach the branch unnoticed. | `missing: CI workflow` | Read-only search found no `.github/workflows` file. | confirmed | 2 | 3 | 6 | Add a minimal GitHub Actions workflow that runs the unit tests. | Alibyek | Review the workflow diff, rerun local tests, and verify the workflow after push. |
| R3 | maintainability | No configured lint/type checking → some quality problems are not automatically detected → maintenance becomes harder as the project grows. | `missing: lint/type check` | Search returned no `pyproject.toml`, `setup.cfg`, `.ruff.toml`, or `mypy.ini`. | confirmed | 2 | 2 | 4 | Consider a reviewed lint/type tool in a future change. | Alibyek | Add only after dependency/tool review, then record its real output. |
| R4 | dependency | Runtime is documented only as Python 3 → different environments may use different Python versions → reproducibility can vary. | `project/README.md` | README and AGENTS.md specify `Python 3` but no exact version. | confirmed | 2 | 2 | 4 | Record the tested Python version and later decide whether to pin it. | Alibyek | Compare `python --version` with the documented supported version. |
| R5 | security | Public input types and trust assumptions are not documented → a future caller may send unexpected values → unsafe or inconsistent failure behaviour may occur. | `project/README.md` | Grep found no explicit accepted-type or trust-boundary contract. | confirmed | 2 | 2 | 4 | Document accepted input types and safe failure expectations. | Alibyek | Review README diff and compare it with the implementation and R1 tests. |

### 6.2 The top two for action

1. **R1** — Score `6` (`L=2`, `I=3`). The code directly performs comparisons and arithmetic on caller-provided values without explicit runtime type guards. A malformed value could therefore interrupt the decision instead of producing a safe result.
2. **R2** — Score `6` (`L=2`, `I=3`). The repository has no CI workflow, so future changes can be committed without an automatic run of the 21 booking tests.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python -m unittest -v` runs the project test suite; the final local run passed 22 tests. |
| 1b | Lint or type check | no | No configured lint or type-checking tool was found in the repository. |
| 1c | Build or run from a clean copy | yes | `python -m py_compile booking.py test_booking.py` completed with exit code 0 and the project requires no package installation. |
| 1d | Pinned dependencies | no | There are no third-party packages, but the runtime is documented only as `Python 3`, not an exact supported Python version. |
| 2a | README accurate | yes | `project/README.md` describes the real files, test command, syntax check and absence of third-party dependencies. |
| 2b | Reproducible setup | yes | The documented setup requires Python 3 and no installation step; the commands were reproduced locally. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` contains all seven required topics and the four forbidden actions. |
| 3a | CI | yes | `.github/workflows/sis-05.yml` was added to run unit tests and the syntax check on the `sis-05` branch and pull requests. |
| 3b | Logging an agent can read | no | The project has no application logging or structured execution log beyond command output. |
| 3c | Security safeguards | yes | AGENTS.md forbids secrets, production deployment, destructive commands and unreviewed dependency changes. |
| 3d | Review gate before merge | no | The project instructions require human review, but no repository branch-protection rule or required-review setting was verified. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

- Row `1b` needs a real configured lint or type-check command.
- Row `1d` needs a clearly documented and verified supported Python runtime version.
- Level 1 currently has only two of its four rows fully satisfied, so it does not meet the 80% rule.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I added an explicit integer-type guard for `start`, `end`, and `now` in `project/booking.py`. I also added `test_R1_non_integer_input_is_rejected` to `project/test_booking.py`. I kept the change small and did not redesign the booking function or introduce new dependencies.

The test that fails before the fix:

```text
cd ~/se-practice

git diff 5ec1af0 -- \
  sis-05/project/booking.py \
  sis-05/project/test_booking.py \
  > sis-05/evidence/R1-final-diff.txt

cat sis-05/evidence/R1-final-diff.txt
```

The reviewed diff:

```text
diff --git a/sis-05/project/booking.py b/sis-05/project/booking.py
index ac8d0ce..5f5ca1b 100644
--- a/sis-05/project/booking.py
+++ b/sis-05/project/booking.py
@@ -1,5 +1,9 @@
 def can_book(start, end, now, blocked, existing):
-    """Return whether the requested interval can be booked for this room."""
+    """Return False for invalid input types or unavailable booking intervals."""
+
+    if not all(type(value) is int for value in (start, end, now)):
+        return False
+
     if not (0 <= start < end <= 1440):
         return False
 
diff --git a/sis-05/project/test_booking.py b/sis-05/project/test_booking.py
index 66de05a..4629c32 100644
--- a/sis-05/project/test_booking.py
+++ b/sis-05/project/test_booking.py
@@ -147,5 +147,14 @@ class BookingTests(unittest.TestCase):
         self.assertEqual(existing, original)
 
 
+
+class RiskMitigationTests(unittest.TestCase):
+
+    def test_R1_non_integer_input_is_rejected(self):
+        self.assertIs(
+            can_book("700", 760, 600, False, []),
+            False
+        )
+
 if __name__ == "__main__":
     unittest.main()
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added `.github/workflows/sis-05.yml`. It checks out the repository, sets up Python, runs `python -m unittest -v`, and performs the Python syntax check. I did not add third-party test or CI dependencies because the project already uses the standard library.

The test that fails before the fix (or why a test is not feasible):

```text
A fail-first unit test is not feasible for R2 because the risk was missing CI infrastructure, not booking runtime behaviour. Before the mitigation, the read-only repository search found no .github/workflows file. The mitigation is verified by reviewing the new workflow file and, after push, its GitHub Actions run.
```

The diff (`git diff`):

```text
diff --git a/.github/workflows/sis-05.yml b/.github/workflows/sis-05.yml
new file mode 100644
index 0000000..5792410
--- /dev/null
+++ b/.github/workflows/sis-05.yml
@@ -0,0 +1,31 @@
+name: SIS 05 Booking Tests
+
+on:
+  push:
+    branches:
+      - sis-05
+  pull_request:
+    paths:
+      - "sis-05/project/**"
+      - ".github/workflows/sis-05.yml"
+
+jobs:
+  test:
+    runs-on: ubuntu-latest
+
+    steps:
+      - name: Checkout repository
+        uses: actions/checkout@v4
+
+      - name: Set up Python
+        uses: actions/setup-python@v5
+        with:
+          python-version: "3.x"
+
+      - name: Run booking tests
+        working-directory: sis-05/project
+        run: python -m unittest -v
+
+      - name: Syntax check
+        working-directory: sis-05/project
+        run: python -m py_compile booking.py test_booking.py
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index da240db..dabb5a4 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -26,4 +26,8 @@ Command: python -m py_compile booking.py test_booking.py
 
 Command: python booking.py
 
-No package installation is required because the project uses only the Python standard library.
+No third-party package installation is required because the project uses only the Python standard library.
+
+## Continuous integration
+
+The repository workflow `.github/workflows/sis-05.yml` runs the unit tests and syntax check for SIS 05.
```

### 8.3 The final checks

The real output of the final test run:

```text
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
test_R1_non_integer_input_is_rejected (test_booking.RiskMitigationTests.test_R1_non_integer_input_is_rejected) ... ok

----------------------------------------------------------------------
Ran 22 tests in 0.000s

OK
syntax exit code: 0
```

Tests and checks I did not run, and why:

I did not run a lint or static type checker because the project has no configured lint/type tool. I also had not yet verified the new GitHub Actions workflow on GitHub at the time of the local final run; that requires pushing the branch and observing the remote workflow result.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | The R1 regression test failed before the fix and passed after the integer-type guard; the complete suite passed 22/22. |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | A CI workflow now exists and contains the unit-test and syntax-check commands; remote execution still needs verification after push. |

**Remaining limitations and trade-offs:**

The project still has no configured lint or static type checker, no exact supported Python runtime pin, no structured runtime logging, and no verified branch-protection review gate. The CI mitigation is present in the repository but still needs a successful remote GitHub Actions run to provide stronger evidence.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Fix only a specifically approved booking risk and preserve all documented acceptance criteria. |
| Isolation (branch or worktree) | Work only on a dedicated feature branch or isolated worktree created from the reviewed baseline. |
| Allowed files | Modify only explicitly approved files under `sis-05/project/`, tests, and required evidence files. |
| Commands | Run only documented safe commands: unit tests, `py_compile`, `git diff`, `git status`, and read-only inspection commands. |
| Time limit | Stop after 20 minutes or after two unsuccessful implementation attempts and request human review. |
| Prohibited operations | No secrets, production deployment, destructive Git commands, force push, or unreviewed dependency changes. |
| Required artifacts | Produce the failing test evidence, reviewed diff, final test output, and a short explanation of the change. |
| Human approval, failure and rollback | Human approval is required before commit or merge; on failure stop and revert only the agent's reviewed changes. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The local evidence supports a conditional release. R1 was reproduced with a failing regression test and its score decreased from 6 to 3 after explicit input validation; the full suite then passed 22/22 tests. R2 also decreased from 6 to 3 because a CI workflow was added, but its remote GitHub Actions execution still needs verification after the branch is pushed. The readiness audit remains at Level 0 because lint/type checking and an exact runtime pin are missing. Therefore I would not treat the repository as fully agent-ready, but the current change can proceed after CI succeeds and a human reviews the diff.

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

Paragraph 1:
- I used ChatGPT, GPT-5.6 Sol.
- Explain what project context I gave it.
- Mention booking.py, tests, README, AGENTS.md.

Paragraph 2:
- Useful suggestion: R1 input type validation.
- Weak/unverified suggestion: original/booking_v1.py might confuse an agent.
- Explain why I marked that only plausible.

Paragraph 3:
- I personally inspected booking.py and test_booking.py.
- R1 test first produced TypeError.
- After the fix, 22/22 tests passed.
- py_compile exit code was 0.
- I also checked missing CI/lint and Python version.

Paragraph 4:
- Explain how AGENTS.md helped with safe commands and forbidden actions.
- Mention what still needs improvement:
  lint/type checker, exact Python version, logging, review gate.

---

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT — 05.12.2026 |
| Exact model | GPT-5.6 Sol |
| Prompt (summary) | I asked for help preparing my baseline Booking Availability Checker repository for SIS 05 and creating agent instructions. |
| Output I used | I used the proposed structure for `project/README.md` and `project/AGENTS.md`, including purpose, architecture, setup, safe commands, conventions, tests and forbidden actions. |
| Problems I found in it | My first terminal paste entered an unfinished heredoc state, so the file creation command did not complete correctly. |
| Changes I made | I cancelled the heredoc and recreated README.md and AGENTS.md with simpler text-only shell blocks. |
| How I verified it | I reran 21 unit tests and the SIS checker. P3, P4 and P5 passed for AGENTS.md. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT — 05.12.2026 |
| Exact model | GPT-5.6 Sol |
| Prompt (summary) | I asked what to do after the baseline and agent instructions were complete. |
| Output I used | I used the suggestion to evaluate the Strategy pattern but choose `not warranted` because `can_book()` is currently small and deterministic. |
| Problems I found in it | The pattern suggestion was architectural reasoning rather than evidence, so I did not change production code only because the assistant mentioned Strategy. |
| Changes I made | I kept `booking.py` unchanged for the pattern decision and documented the before/after structure in the report. |
| How I verified it | I reran all 21 tests and `python -m py_compile`; the tests passed and the syntax check returned exit code 0. The SIS checker then passed L6. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT — 05.12.2026 |
| Exact model | GPT-5.6 Sol |
| Prompt (summary) | I asked ChatGPT to act as a read-only risk reviewer and identify at least five candidate risks across correctness, maintainability, security, dependency and agent operations. |
| Output I used | I investigated the proposed risks about input types, missing lint/type checks, missing CI, runtime version documentation, input-contract documentation and agent confusion. |
| Problems I found in it | The suggestion that `original/booking_v1.py` could confuse an agent was not demonstrated by evidence. The files had no diff and AGENTS.md already warned against editing the original file, so I labelled that finding only plausible. |
| Changes I made | After my own verification I created the risk register. I selected confirmed R1 and R2 for mitigation, added a failing R1 regression test, added input validation, and added a CI workflow. |
| How I verified it | R1 first produced a real TypeError. After the fix the R1 test passed and the complete suite passed 22/22 tests. The final syntax check returned exit code 0, and I reviewed the CI workflow diff. |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | No checker failure is intentionally being kept once the final report is complete. |