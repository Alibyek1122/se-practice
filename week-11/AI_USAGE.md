# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-5.6 Sol | the feature: mock adapter, explain.ts, the button (Task 3) | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/ExplanationPanel.tsx`, `app/src/App.tsx`, `app/src/explain.test.ts` |
| ChatGPT | GPT-5.6 Sol | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| ChatGPT | GPT-5.6 Sol | read-only agentic review (Task 6) | none — "Do not edit files" |
| ChatGPT | GPT-5.6 Sol | the two fixes (Task 7) | `app/src/explain.ts`, `app/src/explain.test.ts` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes

I reviewed the proposed changes and verified them with the existing booking tests, the new explanation tests, the production build, the linter and the Week 11 checker.

**No API key, token or provider call is anywhere in `app/src/`:** yes

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** no

The Task 6 reviewer was a ChatGPT read-only review using supplied project context and could not edit my local repository. I did not record a separate `git status` run immediately after the review, so I am not claiming that evidence.

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no

I used ChatGPT with GPT-5.6 Sol throughout this Week 11 work, including implementation guidance, prompt comparison, read-only review, fixes and report drafting.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes

On timeout or adapter error, `explainAvailability()` catches the failure and returns the deterministic fallback. If an adapter returns an answer that contradicts `isAvailable`, contains an unsupported time, or fails the output-safety checks, the generated output is rejected and the deterministic fallback is returned instead.

**Anything I accepted from the AI without fully understanding it:**

Nothing. I reviewed the changed files, reproduced the V1 failure before the fix, reran the E1–E9 tests after the review fixes, and checked the final feature with the supplied Week 11 checker.

Signed: Alibyek Molshylykh  
Date: 2026-11-29