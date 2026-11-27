# Week 11 — Lab report

**Name:** Alibyek Molshylykh
**Group:** Monday 16:00 - 19:00
**Date:** 28.11.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-5.6 Sol |
| Assistant I reviewed with (tool) | (fill after Task 6) |
| Its exact model (with its version, or `not displayed`) | (fill after Task 6) |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 98b1a37 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN v…` line of a run) | 4.1.12 |

## 2. Task 1 — the baseline

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 28/28 tests passed with Vitest 4.1.12. |
| `npm run build` | yes | pass | Vite production build completed successfully; 1572 modules transformed. |
| `npm run lint` | yes | pass | ESLint completed without errors. It printed a warning that TypeScript 5.6.3 is newer than the officially supported range of the installed `@typescript-eslint` parser. |

### 2.2 The baseline test run

```text
RUN  v4.1.12 /Users/molshylykhalibyek/se-practice/week-11/app

✓ src/booking.test.ts (28 tests)

Test Files  1 passed (1)
Tests       28 passed (28)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts` — `canBook()` |
| The UI component | `app/src/App.tsx` — `App` |
| The repository instructions | `app/AGENTS.md` |

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1–60 characters after trimming | Reject empty text or text longer than 60 characters. |
| `start` | input | string in `HH:MM` format | Reject malformed or invalid time values. |
| `end` | input | string in `HH:MM` format | Reject malformed or invalid time values. |
| `isAvailable` | input | boolean | Must be a boolean produced from the deterministic booking checker. |
| `reasonCode` | input | `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, or `overlap` | Reject any value outside the six fixed reason codes. `available` must agree with `isAvailable=true`; the other codes must agree with `isAvailable=false`. |
| `explanation` | output | non-empty string, maximum 280 characters and maximum 2 sentences | Reject output that contradicts `isAvailable`, invents details, names a time not present in the request, is empty, too long, or exceeds two sentences. Use the fallback instead. |

### 3.3 Acceptance criteria and failure behaviour

F1 Existing availability and overlap rules remain unchanged.

F2 The explanation agrees with the deterministic result; no invented booking details.

F3 Empty, malformed or overly long input is rejected.

F4 API timeout, error or unavailable key produces a safe fallback.

F5 A user can distinguish generated explanation from confirmed booking status. The explanation area will contain the word `generated` and will be displayed separately from the deterministic availability status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | The explanation request is rejected and a clear validation message is shown. The confirmed availability decision is not changed. |
| The model times out | The confirmed availability status remains visible and a safe deterministic fallback explanation is shown. |
| The model fails (error, no key) | The page continues to work and shows a safe fallback explanation based on the deterministic `reasonCode`. |
| The model's answer contradicts the decision, or invents a detail | The model output is rejected and replaced with the safe fallback. The deterministic availability status remains authoritative. |

### 3.4 The flow

```text
Student enters room/time
        ->
canBook(request) + availabilityReason(request)
        ->
{ isAvailable, reasonCode }
        ->
UI shows the confirmed deterministic status
        ->
Student clicks "Explain availability"
        ->
explainAvailability(input, mockAdapter, timeoutMs)
        ->
validate input
        ->
mockAdapter generates explanation
        ->
validate model output
        ->
valid output -> show "Generated explanation"
invalid / timeout / error -> show deterministic fallback

canBook() / availabilityReason() decide availability.
mockAdapter only explains the already-decided result and never changes it.
```

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | |
| The timeout (milliseconds) | |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
