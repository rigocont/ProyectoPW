---
title: KAN-4: Employee signs in and out with corporate single sign-on
kind: flow
domain: stories
tags: [story, kan-4]
summary: What AQUA automated for KAN-4, the result and the files.
sources: [KAN-4]
updated: 2026-12-25
---
# KAN-4: Employee signs in and out with corporate single sign-on

Automated by AQUA, run `run-2125e02af024`.

## Result

## Test report: KAN-4 Employee signs in and out with corporate single sign-on

**Verdict:** PASS | **Risk:** low | executed 5, passed 5, failed 0

every acceptance criterion is covered and passed

### Coverage per acceptance criterion

| AC | Criterion | Scenarios | Status |
|----|-----------|-----------|--------|
| AC-1 | Given a signed-out visitor on the landing page, when they click 'Sign in', then the page 'Sign in to Wellbeing Hub' opens with the button 'Sign in with your corporate account' and the note 'Demo mode: corporate sign-in is simulated.' | SC-1 | passed |
| AC-2 | Given the sign-in page, when the visitor clicks 'Sign in with your corporate account', chooses 'Ana Torres' and clicks 'Continue', then they land on the home page with the heading 'Hi Ana' and the account button shows 'Ana Torres' with the role 'Employee'. | SC-2 | passed |
| AC-3 | Given the sign-in page, when the visitor signs in as 'Luis Ramírez', then the account button shows the role 'Admin'. | SC-3 | passed |
| AC-4 | Given a signed-in user, when they open the account menu and click 'Sign out', then they are taken to the sign-in page and the message 'You have signed out.' is shown. | SC-4 | passed |
| AC-5 | Given a signed-out visitor, when they open the 'nutrition' page directly, then they are sent to the sign-in page, and after signing in they are brought back to the page with the heading 'Nutrition'. | SC-5 | passed |

## Automation files

- `tests/sign-in.spec.ts`

## Reuse of the existing framework

- SC-1: reuse -> tests/sign-in.spec.ts, support/app.ts (Existing spec SC-1 'Visitor opens the sign-in page from the landing page' in tests/sign-in.spec.ts already automates this behaviour.)
- SC-2: reuse -> tests/sign-in.spec.ts, support/app.ts (Existing spec SC-2 'Employee signs in as Ana Torres' and the signIn helper in support/app.ts already cover this.)
- SC-3: reuse -> tests/sign-in.spec.ts, support/app.ts (Existing spec SC-3 'Admin signs in as Luis Ramírez' and the signIn helper already automate this behaviour.)
- SC-4: reuse -> tests/sign-in.spec.ts, support/app.ts (Existing spec SC-4 'Signed-in user signs out' in tests/sign-in.spec.ts already covers this; signIn helper handles the signed-in precondition.)
- SC-5: reuse -> tests/sign-in.spec.ts, support/app.ts (Existing spec SC-5 'Signed-out visitor is redirected to sign in and returned to Nutrition' already automates this behaviour.)
