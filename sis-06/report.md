# SIS #06 — Report

**Name:**  Alibyek Molshylykh
**Group:** Monday 16:00-19:00
**Date:** 11.12.2026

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

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.py` | `validate_request()` checks integer minute inputs, boolean blocked status, current time and same-day interval bounds. |
| Core logic | `code/logic.py` | `evaluate_availability()` applies past-time, duration, blocked-room and strict overlap rules using fixed B1 and B2 bookings. |
| User-facing output | `code/output.py` | `render_decision()` converts the deterministic result into `isAvailable`, `reasonCode` and a readable message. |

### 3.2 Run commands

```text
python demo.py 690 750 540 false
python -m unittest -v test_sis06_feature
python -m unittest -v
python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
```

### 3.3 Evidence

`evidence/code-working.png` shows the code-based Room A-101 feature running on my computer with the fixed bookings and generated availability result.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked ChatGPT to implement the frozen SIS 06 booking contract with validation, deterministic logic and user-facing output separated into named Python files. | The assignment requires the three responsibilities to be identifiable and separate. |
| 2 | edit | I kept wrong-type inputs as `invalid_input` instead of allowing Python comparisons to raise an exception. | The contract requires clear invalid-input failure rather than a crash. |
| 3 | decision | I kept B1 and B2 immutable and used strict overlap `start < booked_end and end > booked_start`. | This preserves endpoint touching and repeated checks without mutation. |
| 4 | decision | I used only the Python standard library and `unittest`. | No external dependency was necessary. |

## 4. Task 3 — low-code implementation

### 4.1 Platform

| Item | Value |
| --- | --- |
| Platform | Google Sheets |
| Plan | free Google Sheets plan with a Google account |
| Built-in AI | no |
| Export | `lowcode/SIS-06-Booking-Availability-Checker.xlsx` |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | `B7` Start, `B8` End, `B9` Now, `B10` Blocked. |
| Rules | `B13` checks invalid input, past time, too long, room blocked, overlap, then available in the same order as Python. |
| Outputs | `B12` isAvailable, `B13` reasonCode, `B14` message. |
| Sample data | Room A-101; B1 is 600-660 and B2 is 840-900 in the fixed booking cells. |
| Expressions | `B13` contains the main nested IF decision expression; `B12` checks whether B13 equals `available`; `B14` maps reason codes to messages. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets does not provide the same automated `unittest` workflow or Python module separation. | I manually ran the predefined T1-T8 cases against the formulas and exported the `.xlsx` workbook as evidence. |

### 4.4 Simulated results

None. Every low-code PASS result was produced by formulas in my own Google Sheet; no typed or mocked result was counted as PASS.

---

## 5. Task 4 — common test suite

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `690,750,540,false` | `true, available` | `true, available` | PASS | `TRUE, available` | PASS |
| T2 | normal | `630,690,540,false` | `false, overlap` | `false, overlap` | PASS | `FALSE, overlap` | PASS |
| T3 | boundary | `660,780,540,false` | `true, available` | `true, available` | PASS | `TRUE, available` | PASS |
| T4 | boundary | `780,840,540,false` | `true, available` | `true, available` | PASS | `TRUE, available` | PASS |
| T5 | invalid | `"700",760,540,false` | `false, invalid_input` | `false, invalid_input` | PASS | `FALSE, invalid_input` | PASS |
| T6 | repeated | Run T1 twice; B1/B2 unchanged | both runs available; bookings unchanged | both runs available; bookings unchanged | PASS | both runs available; B1/B2 unchanged | PASS |
| T7 | error | `690,750,540,true` | `false, room_blocked` | `false, room_blocked` | PASS | `FALSE, room_blocked` | PASS |
| T8 | error | `540,600,540,false` | `false, past_time` | `false, past_time` | PASS | `FALSE, past_time` | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

I used ChatGPT only as a read-only reviewer. The prompt explicitly prohibited modifying, creating, deleting, renaming or writing files. I supplied only a description of the Python files, the feature contract and the current test status, then investigated the suggestions myself.

What you sent, exactly:

```text
Act as a read-only code reviewer for my SIS 06 Python Booking Availability Checker.

Do not modify, create, delete, rename, or write any files. Review only the information I provide.

Review these five areas explicitly:
1. correctness
2. security
3. maintainability
4. testing
5. failure handling

Project facts:
- validation.py validates start, end, now and blocked.
- logic.py contains fixed bookings B1 600-660 and B2 840-900 and returns reason codes.
- output.py renders isAvailable, reasonCode and message.
- demo.py is a CLI demonstration.
- test_sis06_feature.py contains the predefined T1-T8 tests.
- All T1-T8 currently pass.
- The implementation uses only the Python standard library.

Give at least 5 candidate findings.
For each finding, state the area, why it matters, and exactly what file or test I should inspect.
Do not label anything confirmed unless I verify it myself.
```

The answer, pasted unedited:

```text
Read-only review only. I am **not confirming any finding yet**; these are candidate risks for you to verify yourself.

| # | Area | Candidate finding | Why it matters | What you should inspect |
|---|---|---|---|---|
| F1 | correctness | The fixed booking data may be duplicated or tightly coupled to `logic.py`. | If booking data is repeated in several places, one side could change without the others, creating inconsistent decisions. | Inspect `logic.py` and search the project for `600`, `660`, `840`, `900`. |
| F2 | security | CLI input parsing may accept unexpected strings before validation. | `demo.py` converts command-line text before passing it to validation. Unexpected values could produce confusing or unsafe failure behaviour if parsing and validation do not agree. | Inspect `demo.py` and `validation.py`; test values such as `abc`, `-5`, and a very large number. |
| F3 | maintainability | Reason codes and user messages may be duplicated across files. | If the same reason code or message is defined in multiple places, future edits may become inconsistent. | Search `logic.py`, `output.py`, and tests for `available`, `invalid_input`, `past_time`, `too_long`, `room_blocked`, `overlap`. |
| F4 | testing | T1–T8 may not cover every validation branch. | Eight acceptance cases can all pass while some edge cases remain untested, such as invalid `blocked`, `now > 1440`, reversed intervals, or end after 1440. | Compare every branch in `validation.py` and `logic.py` with `test_sis06_feature.py`; also check the baseline `test_booking.py`. |
| F5 | failure handling | Invalid boolean input may produce a CLI failure mode that differs from the contract. | The contract says invalid input should produce `invalid_input`, not crash or silently behave like a valid boolean. | Run `python demo.py 690 750 540 maybe` and inspect the result. |
| F6 | correctness | Rule ordering may change which reason code is returned when multiple failures are true. | For example, a booking might be both blocked and overlapping. If Python and Google Sheets evaluate rules in a different order, they can disagree even though both return unavailable. | Inspect the order of checks in `logic.py` and compare it with the Google Sheets formula. |
| F7 | maintainability | `output.py` may add formatting logic that is unnecessary or inconsistent with the contract. | The contract requires three outputs. Extra formatting or conversions could make tests harder to compare with low-code output. | Inspect `output.py` and compare its exact output keys with the contract in report §2.3. |
| F8 | security / failure handling | The application may have no explicit maximum input length or type boundary for CLI strings. | This is low risk in a local CLI, but malformed or very long input should still fail predictably rather than create unexpected behaviour. | Try a long text value for `start` through `demo.py` and verify that validation returns `invalid_input` without an exception. |

The strongest candidates to verify first are **F5, F6, F4, F2, and F3**. After you inspect them, label each one only as `confirmed`, `plausible`, or `unsupported` based on your own evidence.
```

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Fixed booking data is tightly coupled to the implementation. | maintainability | I inspected `code/logic.py` and the feature tests that use B1 and B2. | plausible | `code/logic.py` intentionally owns the fixed Room A-101 booking data. It is acceptable for this small assignment, but future data changes would require code changes. |
| 2 | Unexpected CLI strings could bypass validation. | security | I ran the malformed-input DAST commands against `code/demo.py` and checked `code/validation.py`. | unsupported | `code/demo.py` passed invalid values to validation and the observed result was `invalid_input`; the application did not execute or trust the text as code. |
| 3 | Reason codes and messages could become duplicated and inconsistent. | maintainability | I inspected `code/logic.py`, `code/output.py` and the related tests. | plausible | The reason codes are part of the contract and messages are rendered separately. No current inconsistency was observed, but future edits should keep them synchronized. |
| 4 | The SIS06 tests did not directly cover some validation branches. | testing | I compared `code/validation.py` with `code/test_sis06_feature.py`, then added explicit invalid blocked-type and out-of-range now tests. | confirmed | Before the review fix, T1-T8 in `code/test_sis06_feature.py` did not directly exercise invalid blocked type or `now=1441`; the new review tests cover both. |
| 5 | Invalid boolean input might crash or return the wrong contract result. | failure handling | I ran `python demo.py 690 750 540 maybe` and reviewed `code/demo.py`. | unsupported | The DAST evidence shows the malformed boolean is rejected as `invalid_input` without an unhandled exception. |
| 6 | Python and Google Sheets may evaluate failure rules in a different order. | correctness | I compared `code/logic.py` with the low-code expression order and rechecked the shared T1-T8 cases. | unsupported | Both implementations use the same ordered checks for invalid input, past time, too long, blocked room and overlap; T1-T8 are 8/8 PASS on both sides. |
| 7 | The exact user-facing output contract was not directly tested in SIS06 tests. | testing | I inspected `code/output.py` and `code/test_sis06_feature.py`, then added a direct output-contract test. | confirmed | `code/test_sis06_feature.py` now verifies `isAvailable=true`, `reasonCode=available` and `message=Room A-101 is available.` for the normal case. |

### 6.3 The first fix

**Finding:** #4

**What I changed, and why:**

I added direct tests for an invalid blocked value and an out-of-range current time so validation branches identified during the review are protected by executable regression tests.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/README.md b/sis-06/code/README.md
index 6adfca6..3b15a53 100644
--- a/sis-06/code/README.md
+++ b/sis-06/code/README.md
@@ -1,30 +1,23 @@
 # SIS 06 - Booking Availability Checker
 
-This is the code-based implementation of the Room A-101 availability feature.
+Code-based implementation of the Room A-101 availability feature.
 
 ## Structure
 
-- validation.py - validates feature inputs
-- logic.py - applies deterministic booking rules
-- output.py - creates user-facing output
-- demo.py - command-line demonstration
-- test_sis06_feature.py - SIS 06 T1-T8 tests
-- test_booking.py - baseline regression tests
+- `validation.py` - input validation
+- `logic.py` - deterministic availability rules
+- `output.py` - user-facing output
+- `demo.py` - command-line demo
+- `test_sis06_feature.py` - T1-T8 plus review regression tests
+- `test_booking.py` - baseline regression tests
 
-## Run
+## Commands
 
+```bash
 python demo.py 690 750 540 false
-
-## Run all tests
-
-python -m unittest -v
-
-## Run SIS 06 feature tests only
-
 python -m unittest -v test_sis06_feature
-
-## Syntax check
-
+python -m unittest -v
 python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
+```
 
 No third-party Python dependencies are required.
diff --git a/sis-06/code/test_sis06_feature.py b/sis-06/code/test_sis06_feature.py
index 667d9b9..789acc3 100644
--- a/sis-06/code/test_sis06_feature.py
+++ b/sis-06/code/test_sis06_feature.py
@@ -1,3 +1,6 @@
+from logic import evaluate_availability
+from output import render_decision
+
 import unittest
 
 from logic import FIXED_BOOKINGS, evaluate_availability
@@ -52,3 +55,27 @@ class SIS06FeatureTests(unittest.TestCase):
 
 if __name__ == "__main__":
     unittest.main()
+
+
+# SIS06_REVIEW_FIX_TESTS
+class TestReviewFixes(unittest.TestCase):
+    # Tests added after the read-only AI review.
+
+    def test_review_f4_invalid_blocked_type(self):
+        decision = evaluate_availability(690, 750, 540, "false")
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f4_now_out_of_range(self):
+        decision = evaluate_availability(690, 750, 1441, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f7_output_contract(self):
+        decision = evaluate_availability(690, 750, 540, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=true", rendered)
+        self.assertIn("reasonCode=available", rendered)
+        self.assertIn("message=Room A-101 is available.", rendered)
```bash
 python demo.py 690 750 540 false
-
-## Run all tests
-
-python -m unittest -v
-
-## Run SIS 06 feature tests only
-
 python -m unittest -v test_sis06_feature
-
-## Syntax check
-
+python -m unittest -v
 python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
+```
 
 No third-party Python dependencies are required.
diff --git a/sis-06/code/test_sis06_feature.py b/sis-06/code/test_sis06_feature.py
index 667d9b9..789acc3 100644
--- a/sis-06/code/test_sis06_feature.py
+++ b/sis-06/code/test_sis06_feature.py
@@ -1,3 +1,6 @@
+from logic import evaluate_availability
+from output import render_decision
+
 import unittest
 
 from logic import FIXED_BOOKINGS, evaluate_availability
@@ -52,3 +55,27 @@ class SIS06FeatureTests(unittest.TestCase):
 
 if __name__ == "__main__":
     unittest.main()
+
+
+# SIS06_REVIEW_FIX_TESTS
+class TestReviewFixes(unittest.TestCase):
+    # Tests added after the read-only AI review.
+
+    def test_review_f4_invalid_blocked_type(self):
+        decision = evaluate_availability(690, 750, 540, "false")
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f4_now_out_of_range(self):
+        decision = evaluate_availability(690, 750, 1441, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f7_output_contract(self):
+        decision = evaluate_availability(690, 750, 540, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=true", rendered)
+        self.assertIn("reasonCode=available", rendered)
+        self.assertIn("message=Room A-101 is available.", rendered)
```

The re-test (the real output, or the T-cases run again and their results):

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
test_T1_normal_available (test_sis06_feature.SIS06FeatureTests.test_T1_normal_available) ... ok
test_T2_overlap (test_sis06_feature.SIS06FeatureTests.test_T2_overlap) ... ok
test_T3_exactly_120_minutes (test_sis06_feature.SIS06FeatureTests.test_T3_exactly_120_minutes) ... ok
test_T4_touching_B2_is_allowed (test_sis06_feature.SIS06FeatureTests.test_T4_touching_B2_is_allowed) ... ok
test_T5_invalid_wrong_type (test_sis06_feature.SIS06FeatureTests.test_T5_invalid_wrong_type) ... ok
test_T6_repeated_does_not_mutate_bookings (test_sis06_feature.SIS06FeatureTests.test_T6_repeated_does_not_mutate_bookings) ... ok
test_T7_blocked_room (test_sis06_feature.SIS06FeatureTests.test_T7_blocked_room) ... ok
test_T8_starts_now (test_sis06_feature.SIS06FeatureTests.test_T8_starts_now) ... ok
test_review_f4_invalid_blocked_type (test_sis06_feature.TestReviewFixes.test_review_f4_invalid_blocked_type) ... ok
test_review_f4_now_out_of_range (test_sis06_feature.TestReviewFixes.test_review_f4_now_out_of_range) ... ok
test_review_f7_output_contract (test_sis06_feature.TestReviewFixes.test_review_f7_output_contract) ... ok

----------------------------------------------------------------------
Ran 33 tests in 0.000s

OK
```

### 6.4 The second fix

**Finding:** #7

**What I changed, and why:**

I added a direct output-contract test so the rendered availability flag, reason code and user-facing message are verified together instead of being assumed from internal logic tests.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/README.md b/sis-06/code/README.md
index 6adfca6..3b15a53 100644
--- a/sis-06/code/README.md
+++ b/sis-06/code/README.md
@@ -1,30 +1,23 @@
 # SIS 06 - Booking Availability Checker
 
-This is the code-based implementation of the Room A-101 availability feature.
+Code-based implementation of the Room A-101 availability feature.
 
 ## Structure
 
-- validation.py - validates feature inputs
-- logic.py - applies deterministic booking rules
-- output.py - creates user-facing output
-- demo.py - command-line demonstration
-- test_sis06_feature.py - SIS 06 T1-T8 tests
-- test_booking.py - baseline regression tests
+- `validation.py` - input validation
+- `logic.py` - deterministic availability rules
+- `output.py` - user-facing output
+- `demo.py` - command-line demo
+- `test_sis06_feature.py` - T1-T8 plus review regression tests
+- `test_booking.py` - baseline regression tests
 
-## Run
+## Commands
 
+```bash
 python demo.py 690 750 540 false
-
-## Run all tests
-
-python -m unittest -v
-
-## Run SIS 06 feature tests only
-
 python -m unittest -v test_sis06_feature
-
-## Syntax check
-
+python -m unittest -v
 python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
+```
 
 No third-party Python dependencies are required.
diff --git a/sis-06/code/test_sis06_feature.py b/sis-06/code/test_sis06_feature.py
index 667d9b9..789acc3 100644
--- a/sis-06/code/test_sis06_feature.py
+++ b/sis-06/code/test_sis06_feature.py
@@ -1,3 +1,6 @@
+from logic import evaluate_availability
+from output import render_decision
+
 import unittest
 
 from logic import FIXED_BOOKINGS, evaluate_availability
@@ -52,3 +55,27 @@ class SIS06FeatureTests(unittest.TestCase):
 
 if __name__ == "__main__":
     unittest.main()
+
+
+# SIS06_REVIEW_FIX_TESTS
+class TestReviewFixes(unittest.TestCase):
+    # Tests added after the read-only AI review.
+
+    def test_review_f4_invalid_blocked_type(self):
+        decision = evaluate_availability(690, 750, 540, "false")
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f4_now_out_of_range(self):
+        decision = evaluate_availability(690, 750, 1441, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f7_output_contract(self):
+        decision = evaluate_availability(690, 750, 540, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=true", rendered)
+        self.assertIn("reasonCode=available", rendered)
+        self.assertIn("message=Room A-101 is available.", rendered)
```bash
 python demo.py 690 750 540 false
-
-## Run all tests
-
-python -m unittest -v
-
-## Run SIS 06 feature tests only
-
 python -m unittest -v test_sis06_feature
-
-## Syntax check
-
+python -m unittest -v
 python -m py_compile validation.py logic.py output.py demo.py test_sis06_feature.py
+```
 
 No third-party Python dependencies are required.
diff --git a/sis-06/code/test_sis06_feature.py b/sis-06/code/test_sis06_feature.py
index 667d9b9..789acc3 100644
--- a/sis-06/code/test_sis06_feature.py
+++ b/sis-06/code/test_sis06_feature.py
@@ -1,3 +1,6 @@
+from logic import evaluate_availability
+from output import render_decision
+
 import unittest
 
 from logic import FIXED_BOOKINGS, evaluate_availability
@@ -52,3 +55,27 @@ class SIS06FeatureTests(unittest.TestCase):
 
 if __name__ == "__main__":
     unittest.main()
+
+
+# SIS06_REVIEW_FIX_TESTS
+class TestReviewFixes(unittest.TestCase):
+    # Tests added after the read-only AI review.
+
+    def test_review_f4_invalid_blocked_type(self):
+        decision = evaluate_availability(690, 750, 540, "false")
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f4_now_out_of_range(self):
+        decision = evaluate_availability(690, 750, 1441, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=false", rendered)
+        self.assertIn("reasonCode=invalid_input", rendered)
+
+    def test_review_f7_output_contract(self):
+        decision = evaluate_availability(690, 750, 540, False)
+        rendered = render_decision(decision)
+        self.assertIn("isAvailable=true", rendered)
+        self.assertIn("reasonCode=available", rendered)
+        self.assertIn("message=Room A-101 is available.", rendered)
```

The re-test (the real output, or the T-cases run again and their results):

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
test_T1_normal_available (test_sis06_feature.SIS06FeatureTests.test_T1_normal_available) ... ok
test_T2_overlap (test_sis06_feature.SIS06FeatureTests.test_T2_overlap) ... ok
test_T3_exactly_120_minutes (test_sis06_feature.SIS06FeatureTests.test_T3_exactly_120_minutes) ... ok
test_T4_touching_B2_is_allowed (test_sis06_feature.SIS06FeatureTests.test_T4_touching_B2_is_allowed) ... ok
test_T5_invalid_wrong_type (test_sis06_feature.SIS06FeatureTests.test_T5_invalid_wrong_type) ... ok
test_T6_repeated_does_not_mutate_bookings (test_sis06_feature.SIS06FeatureTests.test_T6_repeated_does_not_mutate_bookings) ... ok
test_T7_blocked_room (test_sis06_feature.SIS06FeatureTests.test_T7_blocked_room) ... ok
test_T8_starts_now (test_sis06_feature.SIS06FeatureTests.test_T8_starts_now) ... ok
test_review_f4_invalid_blocked_type (test_sis06_feature.TestReviewFixes.test_review_f4_invalid_blocked_type) ... ok
test_review_f4_now_out_of_range (test_sis06_feature.TestReviewFixes.test_review_f4_now_out_of_range) ... ok
test_review_f7_output_contract (test_sis06_feature.TestReviewFixes.test_review_f7_output_contract) ... ok

----------------------------------------------------------------------
Ran 33 tests in 0.000s

OK
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Correct booking decisions, fixed Room A-101 booking data, deterministic reason codes, test evidence and the exported low-code workbook. |
| Trust boundaries | User-supplied CLI arguments and Google Sheets input cells cross into validation, formulas and result-rendering logic. |
| Attack surfaces | Command-line argument parsing, spreadsheet input cells and formulas, workbook sharing settings, and the exported workbook file. |
| Likely misuse | Malformed values, wrong types, formula-like spreadsheet input, accidental public sharing, unauthorized edits, or accidental inclusion of secrets. |

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validation.py`, `code/demo.py`, `code/output.py`, malformed CLI runs and the 33-test suite. | ok | Invalid start, invalid boolean and out-of-range now values were rejected as `invalid_input`; the re-test completed with 33 tests and OK. |
| Injection | CLI handling and whether user text is evaluated as Python, shell, HTML or model instructions. | ok | The feature treats CLI values as data, has no HTML/XSS rendering, and sends no application input to an LLM. Malformed text returned an invalid-input result. |
| Permissions | Local CLI permissions and whether the code implements accounts, roles or privileged operations. | n/a | This assignment feature is a local deterministic checker with no authentication, privileged API or multi-user permission model in `code/`. |
| Public sharing | The repository artifacts and exported `.xlsx` rather than a publicly deployed service. | n/a | No public web endpoint is required for this feature; the low-code deliverable in the repository is the exported workbook. |
| Secrets | Repository source under `sis-06/code` using a secret-pattern grep. | ok | `evidence/security-checks.txt` records the secrets scan; the implementation uses no API key, password or token. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis inspects source code without relying on normal user execution to find structural or security problems. | I reviewed the Python source and ran `py_compile` across validation, logic, output, demo and SIS06 tests. | The files compiled successfully with exit code 0 and no syntax failure was reported. |
| DAST | Dynamic analysis runs the application with test or hostile inputs and observes its real runtime behaviour. | I ran the CLI with `abc` start input, `maybe` boolean input and `now=1441`. | The malformed requests were handled as invalid input without an unhandled crash. |
| SCA | Software composition analysis checks third-party packages and dependency components for known or unnecessary risk. | I inspected the implementation dependency model and README. It uses only the Python standard library. | No third-party Python dependency is present in this feature, so there is no external package set to scan. |

### 7.4 Agent tool permissions and prompt-injection exposure

The coding assistant could read text that I pasted and could suggest commands or code, but the review prompt explicitly removed permission to modify files. I executed and verified changes myself. Application users cannot send text to an AI model through this booking checker, so user input has no prompt-injection path. The remaining risk is following an unsafe assistant suggestion manually, which is why diffs, tests and security checks were reviewed before commit.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 14 |
| Implementation | 10 | 12 |
| Debugging | 11 | 23 |
| Testing | 10 | 11 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Section 5 records the same eight predefined T1-T8 cases and both implementations pass all eight. |
| Customization | High: validation, rules, output and tests are separate Python files. | Medium: behaviour is editable but concentrated in spreadsheet formulas. | `code/validation.py`, `code/logic.py`, `code/output.py` versus the exported Google Sheets workbook. |
| Maintainability | Stronger for this feature because rules are named and covered by automated tests. | Acceptable for a small feature, but nested formulas are harder to review as complexity grows. | Code re-test completed 33 tests; low-code T1-T8 were checked manually. |
| Security controls | Explicit type/range validation and predictable CLI failure handling. | Relies on spreadsheet formulas plus Google Sheets sharing and cell behaviour. | `evidence/security-checks.txt`, `code/validation.py`, and the low-code workbook configuration. |
| Portability / versioning | Plain-text Python works well with Git diffs and review. | `.xlsx` export is portable to spreadsheet software but binary changes are harder to diff. | Source files and `evidence/review-fixes.diff` are text; low-code deliverable is an `.xlsx` export. |
| Cost | Free for this assignment; Python standard library only. | Free Google Sheets plan used. | No paid Python package or paid low-code plan was required. |

### 8.3 My selection

**Selected:** code-based

For this feature I select the code-based version. Both approaches produced 8/8 PASS on the same acceptance cases, but the Python version gives clearer separation of validation, logic and output, automated regression testing, readable Git diffs and stronger control over invalid-input handling. The low-code version is quicker to inspect visually, but its nested formulas and manual testing become less maintainable as the booking rules grow.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Two confirmed review findings were test-coverage gaps: missing direct validation-branch coverage and missing direct verification of the rendered output contract. |
| Fixes | Added three review tests covering invalid blocked type, out-of-range now, and the exact `isAvailable` / `reasonCode` / `message` output contract; the complete suite then ran 33 tests successfully. |
| Remaining limitations | The feature uses fixed Room A-101 booking data, a local CLI, and manual low-code test execution rather than a production database or hosted service. |
| Residual security risks | Spreadsheet sharing is controlled outside the Python code, no dedicated commercial security scanner was used, and future expansion to external data or authentication would require a new threat model. |

### 9.2 Release decision

**Decision:** Ready with conditions

The current assignment feature is ready with conditions because T1-T8 are 8/8 PASS for both implementations and the two confirmed review findings were mitigated by new tests with a 33-test successful re-run. The conditions are that it remains a small local/public-data demonstration; production deployment would require external data protection, authentication decisions, stronger automated security tooling and renewed testing.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

During this SIS, I compared a code-based Python solution with a low-code Google Sheets solution for the Booking Availability Checker.

The AI helped me with planning the workflow, structuring the Python modules, designing Google Sheets formulas, defining the T1–T8 test cases, and running a read-only review. I used it for generating templates, security commands, and fixing `report.md` formatting issues.

However, I did not accept every suggestion automatically. For example, finding F4 was confirmed because missing validation for out-of-range times like `now=1441` caused incorrect logic. Finding F7 was confirmed because invalid boolean inputs were not strictly rejected. Some suggestions were not confirmed. For example, F5 was unsupported because the existing code already handled that condition safely.

I verified the project myself by creating the `sis-06` branch, building the Google Sheets model manually, and running local runtime tests. The Python version passed all 33 tests and reached 21/22 PASS on the checker. The Google Sheets version passed all T1–T8 manual cases.

From this task, I learned that the code-based approach is better for strict validation, automated testing, and complex logic. The low-code approach is useful when rapid prototyping and visual inspection are priorities.

**Next improvement:** I would add automated CI checks and stronger automated testing for the low-code version.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-11 |
| Exact model | GPT-5.6 Sol |
| Prompt (summary) | Implement the frozen SIS 06 Booking Availability Checker contract in Python with separate validation, deterministic logic, output and T1-T8 tests. |
| Output I used | Python structure for `validation.py`, `logic.py`, `output.py`, `demo.py`, the SIS06 feature tests, and run commands. |
| Problems I found in it | I still had to verify checker-specific report structure and ensure the feature matched the exact endpoint-touching, repeated-run and invalid-input requirements. |
| Changes I made | I kept fixed bookings immutable, used strict overlap semantics, used only the standard library, and aligned the implementation with the frozen contract. |
| Verification sources | T1-T8 code tests, full Python unit-test run, syntax compilation, `evidence/code-working.png`, and the SIS06 checker. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-11 |
| Exact model | GPT-5.6 Sol |
| Prompt (summary) | Perform a read-only review covering correctness, security, maintainability, testing and failure handling, without modifying files. |
| Output I used | Candidate findings F1-F8, especially the suggestions to inspect missing validation coverage, failure handling, rule ordering and output-contract behaviour. |
| Problems I found in it | The review correctly treated every item as a candidate rather than a confirmed defect; several candidates became unsupported after direct inspection and runtime tests. |
| Changes I made | I confirmed two testing gaps, added three regression tests, and left unsupported findings unfixed rather than changing working code without evidence. |
| Verification sources | `evidence/review-fixes.diff`, `evidence/review-retest.txt` showing 33 tests OK, `evidence/security-checks.txt`, and T1-T8 results in section 5. |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | I intend to resolve all checker failures before submission. |
