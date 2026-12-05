# StudentWallet — Submission Readiness (2026-12-06)

This checklist records repository, CI, deployment, and Jira evidence inspected through 2026-12-06. It is a status report, not a claim that every course requirement has been completed. Compare it with Dr. Cherry Aly's latest rubric.

## Verified technical work

- [x] Public GitHub repository and deployed Vercel application are present.
- [x] Vitest domain-level acceptance checks cover valid expense creation, non-positive amount rejection, editing without duplication, the 80% warning, and exceeding 100%.
- [x] GitHub Actions CI runs frozen Bun installation, Vitest, TypeScript checking, and the production build.
- [x] Latest full CI run #128 (run ID 47575999240) passed on commit `ab83d7f8883e8f4974d298ab94c083036c6da8ed`. Every step passed: locked dependency install, Playwright browser tests, Vitest, Cucumber, six Firestore Emulator tests, scoped coverage, TypeScript, and production build. See [GitHub Actions run](https://github.com/abdullah1xcd/StudentWallet/actions/runs/47575999240).
- [x] Vercel production deployment was documented as READY. Public production alias: https://student-wallet-seven.vercel.app/.
- [x] Week 5 quality PR #2 and Firestore Emulator tests PR #3 are documented as merged.
- [x] Automated testing scope and limitations are documented.
- [x] Code audit found and corrected the exact-100% budget boundary: Jira SW-17 requires an exceeded alert at 100% or above, and the earlier implementation classified exactly 100% as a warning.
- [x] Budget threshold classification now uses the unrounded ratio to avoid triggering alerts early due to one-decimal display rounding.
- [x] Budget entry accepts cents and the service rounds persisted values to two-decimal monetary precision.
- [x] CI run #128 passed after the budget-threshold and precision changes, including unit tests, Cucumber, emulator rules, Playwright, coverage, TypeScript, and production build.
- [x] Five Cucumber scenarios (26 steps) and six Firestore Emulator security-rule integration tests are documented.
- [x] Ten Playwright browser tests cover public navigation, registration/sign-in navigation, unauthenticated protected-route redirects, and mobile landing-page visibility. The latest test edit adds assertions for email/password fields and reset navigation; CI run #134 is pending. These tests do not prove authenticated CRUD in production.
- [x] An 80% coverage threshold is enforced for `src/utils/calculations.ts`; the recorded V8 report is module-scoped, not whole-app coverage.
- [x] User-testing procedure and blank evidence template are present.
- [x] Fictional reviews are labelled demo-only and are not treated as real feedback.
- [x] Four owner-confirmed positive feedback summaries are recorded as paraphrases, not verbatim quotations or proof of task completion.
- [x] AI-assisted work log is present.

## Items that remain incomplete or require team evidence

### Real user testing

- [ ] At least three real participants complete the agreed tasks.
- [ ] Record each participant's actual task outcomes with anonymous codes P01, P02, and P03.
- [ ] Record genuine observations, blockers, and feedback; retain anonymized supporting evidence where permitted.
- [ ] Review findings with the Product Owner and update the backlog based on evidence.

**Evidence limitation:** Firebase Authentication account records establish account activity, not successful end-to-end task completion. Feedback paraphrases do not prove that specific workflows were tested.

### Scrum process and Jira

Jira board 3 (SW) was inspected on 2026-12-06. The board has 24 issues (5 Epics, 15 Stories, and 4 Tasks). The inspected issue records are all `To Do` and unassigned. Jira lists all six sprints as `Future`, including Sprint 0–2 whose scheduled end dates have passed. Sprint 3 is scheduled for 6–12 Dec 2026; Sprint 4 is scheduled for 13–19 Dec 2026.

The Sprint 3 sprint-data query returned four stories (SW-15 to SW-18), all To Do and unassigned, with 13 estimated points and 0% completion at the 2026-12-06 snapshot. Sprint 4 contains two stories (SW-6 and SW-19), both To Do and unassigned, with six estimated points. These are Jira configuration snapshots, not verified delivery outcomes.

- [ ] Reconcile actual work and statuses for all 24 Jira issues.
- [ ] Assign actual owners after the team confirms ownership.
- [ ] Reconcile Sprint 0–2 dates/states with what actually happened.
- [ ] Confirm Sprint 3 Product Owner and Scrum Master rotation and record the new role holders in `docs/project/team-roles.md`.
- [ ] Verify TA approval and team membership/account evidence for SW-20.
- [ ] Confirm team review of project vision (SW-21), backlog estimates/priorities (SW-22), and Definition of Done/repository setup (SW-23).
- [x] Implemented email/password sign-in and registration UI, password reset action, and retained Google sign-in (commits `a973365` and `bba9d82`).
- [x] Browser form-visibility and navigation checks for email/password registration and login passed in CI run #140 (commit `ce69c2f`).
- [ ] Verify Firebase Console Email/Password provider and Vercel authorized domains, then manually test registration/login/reset with a safe test account before accepting SW-5. Do not transition it to Done before those checks.

Do not bulk-transition issues to Done or assign owners based only on code presence, documentation, or assumed role responsibility.

### Sprint evidence

- [ ] Complete Sprint 3 Review minutes with the actual demonstration, accepted/rejected stories, stakeholder feedback, and evidence.
- [x] Sprint 4 retrospective meeting occurrence was confirmed by the project owner on 2026-12-06.
- [ ] Complete Sprint 4 retrospective minutes: date, facilitator, attendees, actual Start/Stop/Continue notes, lessons, and agreed action owners/due dates were not supplied.
- [ ] Resolve the date discrepancy: Jira schedules Sprint 4 for 13–19 Dec 2026, but the project owner reports that its retrospective meeting has already taken place as of 6 Dec. Confirm whether it was held early or whether the sprint label/schedule is incorrect.
- [ ] Populate velocity and burndown only after Jira sprint history and daily progress are reconciled. See `docs/project/velocity-burndown.md`.
- [ ] Confirm Sprint 3 role rotation and actual story ownership.

### Testing depth and production verification

- [x] CI includes Vitest, Cucumber, Firestore Emulator rules tests, Playwright public-route tests, TypeScript checking, and production build.
- [ ] Extend browser tests to authenticated expense/budget CRUD using a dedicated safe test account.
- [ ] Run and record authenticated production Google sign-in and user-isolated create/read/update/delete flows.
- [ ] Run and record production manual smoke tests with fictional test data only.
- [x] Production release and rollback runbook exists; it documents a procedure and does not claim a rollback was executed.
- [ ] Execute a rollback demonstration only if required by the rubric and record the actual deployment IDs and smoke-test outcome.

### Release

- [ ] Complete real participant task testing and team review requirements.
- [ ] Resolve Jira and sprint evidence above.
- [ ] Run final production smoke tests for authenticated workflows.
- [ ] Obtain explicit team approval before creating the `v1.0` tag/release.
- [ ] Perform and record production smoke test using a dedicated test account.

### Latest authentication work (2026-12-06)

- Email/password login and registration forms were added while preserving Google authentication.
- Login includes password-reset email flow and basic Firebase error messaging.
- Browser coverage now checks visible login and registration form fields; it does not submit credentials or prove Firebase provider configuration.
- CI run #131 passed on the login-page commit. Run #132 failed only because a registration navigation link no longer matched the existing browser test; the link was restored in commit `3b83465`. Run #140 passed with the corrected exact-label selectors; run #142 also passed after documentation updates. Vercel production has not yet been updated with the auth UI: a manual deployment request was blocked by Vercel's daily deployment API limit (HTTP 402; retry after 24 hours). Do not call the auth change production-verified.

## Evidence links

- Repository: https://github.com/abdullah1xcd/StudentWallet
- Production application: https://student-wallet-seven.vercel.app/
- Latest successful full CI before authentication UI changes: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47575999240
- Authentication UI CI: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576419409
- Discussion preparation: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/discussion/dr-cherry-discussion-guide.md
- Sprint 3 execution plan: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/project/sprint-3-execution-plan.md
- Release and rollback runbook: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/project/release-and-rollback-runbook.md
- Real user-testing record: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/testing/real-user-testing-record.md
- Sprint 3 review template: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/sprint-reviews/sprint-3-review.md
- Sprint 4 retrospective: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/retrospectives/sprint-4.md
- Velocity and burndown snapshot: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/project/velocity-burndown.md
- User feedback and Firebase registration evidence: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/user-feedback.md

## Important

A green CI run and successful deployment establish technical build/deploy status only. They do not prove that every backlog story is accepted, that participants completed specified workflows, or that Scrum ceremonies and role rotation took place. The retrospective meeting occurrence is owner-confirmed, but its minutes are incomplete until the team supplies the missing details.
