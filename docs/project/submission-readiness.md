# StudentWallet — Submission Readiness

**Audit date:** 6 December 2026  
**Repository:** https://github.com/abdullah1xcd/StudentWallet  
**Production app:** https://student-wallet-seven.vercel.app/  
**Jira board:** https://abdullahmohamedharoon8.atlassian.net/jira/software/projects/SW/boards/3

This is an evidence-based checklist. Confirm the final requirements against Dr Cherry Aly's latest rubric before submission.

## Verified engineering evidence

- [x] Public GitHub repository and Vercel production app exist.
- [x] Email/password registration and sign-in UI are implemented; Google sign-in and password-reset flows are present in the application.
- [x] Browser checks cover auth form visibility/navigation and protected-route redirects. These do not prove successful Firebase authentication with a real account.
- [x] Budget logic handles the 80% warning and alert at or above 100%; classification uses the raw ratio before display rounding.
- [x] Budget amounts support cents and normalize persisted values to two decimal places.
- [x] Transaction, category, budget, reporting and CSV-export implementations are present in the source tree.
- [x] Cucumber domain acceptance scenarios and Firestore Emulator security-rule tests are included.
- [x] Playwright browser tests cover public navigation, auth-form visibility/navigation, unauthenticated route guards and mobile landing-page visibility.
- [x] The 80% coverage threshold is scoped to `src/utils/calculations.ts`; it is not whole-application coverage.
- [x] Definition of Done, user-testing protocol, real-user evidence log, Sprint Review/Retrospective templates and discussion guides exist.
- [x] Backlog-to-source traceability document exists at `docs/project/backlog-implementation-traceability.md`.
- [x] Sprint review outcome and discussion preparation documents are present.

## CI evidence

- [x] GitHub Actions CI run #146 passed on commit `e0d6e676e6588b8c416a399c7422f75ae7cfecb5`: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47577998551
- [x] Latest checked CI run #147 passed on documentation commit `bdb37a4fc3df27ae9c71d4a85dc50ea4caa8ba2b`: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47578239765
- [x] Run #147 completed successfully. The workflow includes unit, browser E2E, Cucumber acceptance, Firestore security-rule, coverage, TypeScript and production-build checks.

A green CI run verifies the automated workflow on its commit. It does not establish Firebase Console configuration, successful production authentication, real-user testing, team acceptance or instructor approval.

## Deployment

- [x] Vercel production deployment is READY on commit `e0d6e676e6588b8c416a399c7422f75ae7cfecb5`.
- [x] The production deployment contains the application implementation and the discussion cheat sheet.
- [ ] Perform a manual smoke test against the public production alias: https://student-wallet-seven.vercel.app/
- [ ] Confirm the production app's authentication providers and authorized domain in Firebase Console.

The later commit `bdb37a4` updates documentation only; CI #147 passed for it. The latest production deployment inspected remains READY on `e0d6e67`. Do not claim that the documentation-only commit was deployed unless a deployment record confirms it.

## Firebase and production smoke tests — pending owner verification

- [ ] Confirm Email/Password provider is enabled in the Firebase project used by production.
- [ ] Confirm Google provider is enabled and its OAuth configuration is valid.
- [ ] Confirm `student-wallet-seven.vercel.app` is listed under Firebase Authentication authorized domains.
- [ ] Using a dedicated test account, verify successful registration and sign-in.
- [ ] Verify invalid credentials produce a safe, understandable error.
- [ ] Verify password-reset email delivery.
- [ ] Verify authenticated dashboard access and sign-out/protected-route behavior.
- [ ] Verify authenticated transaction create/edit/delete, budget updates, reports and CSV export with fictional test data.

These steps require Firebase Console access and a real browser session. Source code and emulator tests cannot substitute for them.

## Real-user testing — evidence not yet supplied

- [ ] Conduct at least three genuine participant sessions if required by the rubric.
- [ ] Record actual task outcomes for each participant (Pass / Partial / Fail / Not tested / Not available).
- [ ] Record observed blockers separately from opinions and suggestions.
- [ ] Anonymize notes and link findings to Product Backlog decisions.

The user-testing script is a protocol, not evidence that sessions happened. Firebase Authentication account records prove account activity only; they do not prove task completion. Positive feedback paraphrases or sample reviews do not prove a real testing session. Never report simulated feedback as real.

## Scrum process and Jira — not reconciled

The latest project-wide Jira snapshot checked on 6 December 2026 contained 24 issues (5 Epics, 15 Stories, 4 Tasks); all 24 were To Do and unassigned. This is a Jira workflow state, not proof that no implementation exists. Do not bulk-transition issues to Done or invent assignees.

- [ ] Reconcile each issue's status against work actually completed and demonstrated.
- [ ] Confirm story/task owners with the team, then update Jira assignees.
- [ ] Reconcile sprint records: the last inspected Jira snapshot showed all six sprints as Future, including sprints whose scheduled dates had passed.
- [ ] Confirm Sprint 3 Product Owner and Scrum Master rotation and record actual role holders in `docs/project/team-roles.md`.
- [ ] Confirm team membership and TA approval evidence for SW-20.
- [ ] Record actual team review/approval of project vision, backlog priorities/estimates, and Definition of Done (SW-21 to SW-23).

Original role records in `docs/project/team-roles.md` are historical assignments. Sprint 3 replacement role holders and story owners remain unconfirmed.

## Sprint ceremony evidence

- [x] Project owner confirmed that a Sprint 4 retrospective meeting occurred on 6 December 2026.
- [ ] Complete Sprint 4 retrospective minutes with the actual meeting date, facilitator, attendees, Start/Stop/Continue notes, lessons and action owners/due dates.
- [ ] Resolve the date discrepancy: Jira scheduled Sprint 4 for 13–19 December 2026, while the project owner reported that its retrospective had already occurred on 6 December. Confirm whether it was held early or the sprint label/schedule is incorrect.
- [ ] Complete Sprint 3 Review minutes with the actual date, attendees, demonstrated stories, acceptance decisions, genuine user feedback and evidence.

The retrospective document intentionally records only that the meeting was reported as held; it does not invent details that were not supplied.

## Final release / discussion gate

**Current assessment: implementation and automated CI substantially prepared; final course acceptance not yet evidenced.**

Before declaring the project fully complete, close the Firebase configuration and production smoke tests, collect genuine user-testing evidence if required, complete accurate ceremony minutes, reconcile Jira with the team's actual work, and obtain the Product Owner/instructor decision. These human actions cannot be truthfully completed by editing repository files alone.
