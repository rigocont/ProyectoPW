---
title: KAN-20: Daily mental health check-in
kind: flow
domain: stories
tags: [story, kan-20]
summary: What AQUA automated for KAN-20, the result and the files.
sources: [KAN-20]
updated: 2026-12-26
---
# KAN-20: Daily mental health check-in

Automated by AQUA, run `run-b158f9826093`.

## Result

## Test report: KAN-20 Daily mental health check-in

**Verdict:** PASS | **Risk:** medium | executed 4, passed 4, failed 0

passed, but an acceptance criterion is ambiguous

### Coverage per acceptance criterion

| AC | Criterion | Scenarios | Status |
|----|-----------|-----------|--------|
| AC-1 | Given a signed-out visitor, when they sign in as 'Ana Torres', then they land on the home page with the heading 'Hi Ana'. | SC-1 | passed |
| AC-2 | Given the signed-in home page, when the user opens 'Mental health', then the page 'Mental health' shows the 'Check-in' tab with the question 'How are you feeling today?'. | SC-2 | passed |
| AC-3 | Given the check-in form, when the user chooses 'Good', chooses 'Family' under 'What's affecting it? (optional)', types 'AQUA Automated text' in 'Note (optional)' and clicks 'Save check-in', then the message 'Check-in saved' is shown. | SC-3 | passed |
| AC-4 | Given the check-in was saved, then the page shows that the user is feeling good today, and 'Recent check-ins' includes the new entry with 'Good', 'Family' and 'AQUA Automated text'. | SC-4 | passed |

## Automation files

- `tests/mental-health-check-in.spec.ts`

## Reuse of the existing framework

- SC-1: reuse -> tests/mental-health-check-in.spec.ts, support/app.ts (Existing spec SC-1 in tests/mental-health-check-in.spec.ts already automates this sign-in; the signIn helper in support/app.ts is reused.)
- SC-2: reuse -> tests/mental-health-check-in.spec.ts, support/app.ts (Existing spec SC-2 in tests/mental-health-check-in.spec.ts already covers this; signIn from support/app.ts is reused.)
- SC-3: reuse -> tests/mental-health-check-in.spec.ts, support/app.ts (Existing spec SC-3 in tests/mental-health-check-in.spec.ts already automates saving the check-in; signIn from support/app.ts is reused.)
- SC-4: reuse -> tests/mental-health-check-in.spec.ts, support/app.ts (Existing spec SC-4 in tests/mental-health-check-in.spec.ts already verifies the saved state and the recent check-ins entry; signIn from support/app.ts is reused.)
