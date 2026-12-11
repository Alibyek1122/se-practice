# Week 13 — Lab report

**Name:** 
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | `week-12` |
| Baseline commit — Part 1, step 5 | `6a00ab9` |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | `npm test` |
| My GitHub username | `Alibyek1122` |
| My reviewer's GitHub username (reviews my PR) |  |
| The classmate whose PR I review (GitHub username) |  |
| AI chat for Parts 7–8 (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-5.6 Sol |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `node_modules`, `dist`, logs, editor files and `.DS_Store` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the repository root:

```text
week-13/app/.gitignore:23:.env  week-13/app/.env
week-13/app/.gitignore:9:node_modules   week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
npm test

Test Files  3 passed (3)
Tests  46 passed (46)
Start at  20:20:22
Duration  244ms
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | `#19` | `#20` |
| Title | Improve feedback for 121-minute booking request | Add regression test for 121-minute duration feedback |
| Current behaviour | A 121-minute request returns `too_long`, but the message does not name the entered 121 minutes or give complete corrective guidance. | The suite did not have a dedicated regression test that pinned the 121-minute feedback message. |
| Expected behaviour | Keep `too_long`, name the 120-minute limit, name the entered 121 minutes, and tell the user to choose 120 minutes or less. | Add a C3 regression test that checks `too_long`, 120, 121 and corrective guidance without changing booking decisions. |
| Acceptance criteria | Reason code remains `too_long`; feedback names 120 and 121 and gives corrective guidance; no decision changes. | Regression test fails on baseline, passes after the fix, and C1-C7 reason codes remain unchanged. |
| Owner (assignee) | `Alibyek1122` | `Alibyek1122` |
| Labels | `enhancement` | `test` |
| Status (board column or open / closed) | open | open |
| Linked to | Related regression work: `#20` | Related to `#19` |

### 3.2 The board

`evidence/issues.png` shows issues `#19` and `#20` on the Practice 13 workflow board / issue list and records their current status.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at baseline commit `6a00ab9` |

### 4.2 Its commits

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `d6c8592` | Explain the 120-minute limit for long requests (#19) | `#19` |
| `ebdf657` | Add C3 regression test for 121-minute feedback (#20) | `#20` |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/week12Availability.ts` | Only the `too_long` feedback message changed. | `#19` |
| `src/week13DurationFeedback.test.ts` | Added the C3 121-minute regression test. | `#20` |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a positive whole-number duration. | `invalid_time` — Enter a positive whole-number duration. | PASS |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available 11:30-13:30. | `available` — Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long` + new message | `too_long` — A booking can last at most 120 minutes. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — Overlaps B1 10:00-11:00. | `overlap` — Overlaps B1 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` — Room A-101 is blocked. | `room_blocked` — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available 13:00-14:00. | `available` — Room A-101 is available 13:00-14:00. | PASS |
| C7 | after C1-C6, inspect B1/B2 | `unchanged` | `unchanged` — [{"id":"B1","start":600,"end":660},{"id":"B2","start":840,"end":900}] | `unchanged` — [{"id":"B1","start":600,"end":660},{"id":"B2","start":840,"end":900}] | PASS |

### 5.2 The suite on the branch

The regression test is `src/week13DurationFeedback.test.ts`, test name `C3: 121 minutes is too_long and says the limit`.

The test command and its **real** output on the branch:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run

9:16:38 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
9:16:38 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

[1m[30m[46m RUN [49m[39m[22m [36mv4.1.12 [39m[90m/Users/molshylykhalibyek/se-practice/week-13/app[39m

 [32m✓[39m src/week13DurationFeedback.test.ts [2m([22m[2m1 test[22m[2m)[22m[32m 2[2mms[22m[39m
 [32m✓[39m src/week12Availability.test.ts [2m([22m[2m8 tests[22m[2m)[22m[32m 3[2mms[22m[39m
 [32m✓[39m src/explain.test.ts [2m([22m[2m10 tests[22m[2m)[22m[32m 10[2mms[22m[39m
 [32m✓[39m src/booking.test.ts [2m([22m[2m28 tests[22m[2m)[22m[32m 5[2mms[22m[39m

[2m Test Files [22m [1m[32m4 passed[39m[22m[90m (4)[39m
[2m      Tests [22m [1m[32m47 passed[39m[22m[90m (47)[39m
[2m   Start at [22m 21:16:38
[2m   Duration [22m 376ms[2m (transform 122ms, setup 0ms, import 157ms, tests 20ms, environment 0ms)[22m
```

### 5.3 Before and after

`evidence/before.png` shows C3 on the baseline: 121 minutes returns `too_long` with the old message. `evidence/after.png` shows the same request after the change: the reason code remains `too_long`, while the message now names 121, the 120-minute limit and tells the user to choose 120 minutes or less.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | `https://github.com/Alibyek1122/se-practice/pull/21` |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Improve 121-minute duration feedback |
| Issues linked | `#19`, `#20` |

The description as it stands on GitHub, pasted:

```text
## Problem

A 121-minute booking request correctly returned `too_long`, but the message only said that a booking can last at most 120 minutes. It did not mention the entered value (121) or tell the user what to do.

## Changed files

- `week-13/app/src/week12Availability.ts`
  - improved only the `too_long` message
  - reason code and booking decision remain unchanged
- `week-13/app/src/week13DurationFeedback.test.ts`
  - added regression coverage for the 121-minute case

Related to #19
Related to #20

## Test evidence

- Baseline regression test failed because the old message did not contain `121`.
- Branch suite passes.
- C1-C7 reason codes are unchanged before and after.
- Evidence: before.png, after.png, fix.diff, cases-before.txt, cases-after.txt.

## Risks

Low risk. The change only updates the user-facing message for the `too_long` case and adds a regression test. No booking decision logic, fixed booking data, or reason codes were changed.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Act as a read-only reviewer for my Practice 13 pull request diff.

Do not modify, create, delete, rename, or write any files.

Review the change as:
1. a security reviewer,
2. a performance reviewer,
3. a test reviewer.

Context:
- The feature is a Smart Campus availability checker.
- Only the user-facing message for a 121-minute request changed.
- The reason code remains `too_long`.
- No booking decision must change.
- A regression test was added.
- Baseline: 46/46 tests passed.
- After change: 47/47 normal project tests passed.
- C1-C7 reason codes are unchanged before and after.
- The new message includes 121, the 120-minute limit, and tells the user to choose 120 minutes or less.

Give at least 3 candidate findings.
For each finding include:
- area: security, performance, or testing
- why it might matter
- what file/test I should inspect
- do not mark anything confirmed; I will verify each finding myself.

Attached context: `week-13/evidence/fix.diff`.
```

The answer, unedited:

```text
Read-only review only. I am not marking any finding as confirmed; these are candidate findings for you to verify yourself.

F1 testing: the regression test may cover only 121 and not other values above the limit.
F2 performance: interpolating the duration creates a string on each too-long request, probably negligible but worth inspecting.
F3 security: durationMinutes is interpolated into the user-facing string; verify it is constrained to a number.
F4 testing: unchanged reason codes alone may not prove isAvailable and fixed booking state stayed unchanged.
F5 testing: the corrective-guidance assertion uses a broad regex rather than one exact sentence.
F6 security: inspect the focused PR diff for unrelated files, generated content or secrets.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | Interpolating `durationMinutes` could be unsafe if arbitrary text reached the message. | `app/src/week12Validation.ts:52` | low | unsupported | `durationMinutes` is checked with `Number.isInteger` and must be a positive number before availability logic uses it. |
| performance | Building the `too_long` feedback string adds work on every long request. | `app/src/week12Availability.ts:74` | low | unsupported | The branch changes one message construction only; there is no new loop, network call, database access or expensive calculation. |
| tests | The existing 121-minute Week 12 case checks `too_long` but does not assert the user-facing message. | `app/src/week12Availability.test.ts:51` | low | confirmed | I opened the baseline test and verified T5 checks `isAvailable` and `reasonCode`, but not the message text required by issue #20. |

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Allowed files:
- week-13/app/src/week13DurationFeedback.test.ts
- week-13/app/src/week12Availability.ts
Test command: npm test
```

The answer, unedited:

```text
Goal: verify or add a 121-minute regression test without changing the `too_long` reason code or booking decisions. Work only on an isolated feature branch with fictional Room A-101 data. Allowed files are the Week 13 duration-feedback test and the message file; existing tests are inspection-only. Allowed commands are git status, git diff, npm test, focused Vitest, cat, grep and sed. Runtime limit is 10 minutes. Do not access secrets, credentials, .env, production systems, external personal data or deploy. Return the exact diff, focused and full test output, changed-file summary, C1-C7 verification and a reviewable PR description. Human classmate approval is required before merge. If tests fail or unrelated changes appear, stop and roll back the focused commit.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue `#20`: add or verify a 121-minute regression test without changing the `too_long` booking decision. |
| Allowed files | `app/src/booking.ts`, `app/src/booking.test.ts` for repository inspection and related booking-test context; the agent may propose a new focused 121-minute test under `app/src/` but must return it for human review before any merge. |
| Allowed commands | `git status`, `git diff`, `npm test`, focused `npx vitest run`, `cat`, `grep`, `sed`. |
| Runtime limit | 10 minutes |
| Sandbox | Isolated feature branch from `week-13`; fictional Room A-101 data only; local repository and local tests only. |
| Forbidden | Do not access secrets, keys, tokens, credentials or `.env`; do not access production; do not deploy; do not make unrelated edits; do not merge or push directly to `main` or `week-13`. |
| Must return | A feature branch, exact diff, focused and full test logs, changed-file summary, C1-C7 verification, and a reviewable pull request description. |
| Human approval | A course classmate must review and approve the pull request before merge. |
| Rollback | If tests fail, booking decisions change, or unrelated changes appear, stop and reset or revert the focused commit to the starting branch state. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR `#21` links issues `#19` and `#20`. |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff` contains only the message change and the regression test. |
| Required tests pass and evidence is visible | yes | Baseline 46/46 PASS; branch 47/47 PASS; C1-C7 reason codes unchanged; before/after evidence captured. |
| Reviewer questions are answered | no | No classmate review comments have been received yet. |
| Human reviewer approves before merge | no | Human classmate approval is still pending. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | n/a |
| Blocker and next step (if NO MERGE) | Obtain two substantive classmate review comments, answer them, receive approval, re-check all five gates, then merge only if all gates are yes. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 6a00ab9 week-13: baseline with README and .gitignore
*   120c1dd Merge pull request #1 from Alibyek1122/week-03
|\  
| * a845720 week-03: complete final review and checker report
| * a68f4b7 week-03: complete final review and checker report
| * b64af5f week-03: complete disclosure and submission declaration
| * ec84de4 week-03: complete requirements artifacts
| * f9fab1b week-03: add initial practice files
|/  
* 423931f .
* 2747a86 Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | `#19`, `#20` |
| Branch | `fix/duration-feedback` |
| Commit IDs | `d6c8592`, `ebdf657` |
| Pull request | `#21` — `https://github.com/Alibyek1122/se-practice/pull/21` |
| Reviewer | pending course classmate |
| Test result | baseline 46/46 PASS; branch 47/47 PASS; C1-C7 reason codes unchanged |
| Final merge status | NO MERGE — waiting for required human review |

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| pending | Replace this row with the exact checker IDs after running `python tests/check_workflow.py`. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

In Practice 13, I worked on issue #19 and improved the C3 feedback for a 121-minute booking.

Before the change, C3 correctly returned too_long, but the message did not show the entered value 121 or explain what the user should do.

Issue #20 added a regression test. The new test failed on the baseline and passed after the message change.

I also compared C1-C7 before and after the change and verified that the reason codes did not change.

The AI review suggested several possible risks, but I checked them myself before classifying them.

The main thing I learned is that a small code change still needs an issue, branch, tests, review, evidence and a merge gate.
