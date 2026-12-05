# StudentWallet — Submission Readiness

**Audit date:** 6 December 2026  
**Repository:** https://github.com/abdullah1xcd/StudentWallet  
**Production alias:** https://student-wallet-seven.vercel.app/  
**Jira board:** https://abdullahmohamedharoon8.atlassian.net/issues/?jql=project%20%3D%20SW

This is an evidence-based checklist, not a declaration that every course requirement is complete. Confirm the final requirements against Dr Cherry Aly's latest rubric.

## Verified engineering evidence

- [x] Public GitHub repository and Vercel production app exist.
- [x] Email/password registration and sign-in UI implemented; Google sign-in retained; password-reset action included.
- [x] Browser checks cover auth form visibility/navigation and protected-route redirects. They do not prove successful Firebase authentication with a real account.
- [x] Budget logic handles the 80% warning and alert at or above 100%; classification uses the raw ratio before display rounding.
- [x] Budget amounts support cents and normalize persisted values to two decimal places.
- [x] Transaction, category, budget, reporting and CSV-export implementations are present in the source tree.
- [x] Cucumber domain acceptance scenarios and six Firestore Emulator security-rule tests are included.
- [x] Playwright browser tests cover public navigation, auth-form visibility/navigation, unauthenticated route guards and mobile landing-page visibility.
- [x] The 80% coverage threshold is scoped to `src/utils/calculations.ts`; it is not whole-application coverage.
- [x] Definition of Done, user-testing protocol, real-user evidence log, Sprint Review/Retrospective templates and discussion guide exist.
- [x] Backlog-to-source traceability document added at `docs/project/backlog-implementation-traceability.md`.

## CI evidence

- [x] CI run #140 passed for the auth browser-check changes: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576660454
- [x] CI run #143 passed after documentation updates: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576853834
- [x] Latest CI run #144 passed on traceability commit `871be6b7af59c4c2c803e549a390a1dec5e3b463`: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47577111961

A green CI run verifies the workflow checks on that commit. It does not establish Firebase Console configuration, production deployment of that commit, user acceptance, or real-user testing.

## Deployment and authentication — still pending

- [ ] Enable Firebase Authentication Email/Password provider.
- [ ] Confirm Google provider configuration.
- [ ] Confirm the production Vercel domain is in Firebase authorized domains.
- [ ] Deploy the auth implementation commit and verify the deployed Git SHA.
- [ ] Test successful registration, login, invalid credentials, password reset email, and protected dashboard access with a dedicated safe test account.

**Deployment snapshot:** The latest Vercel production deployment inspected is READY but points to older commit `ab83d7f8883e8f4974d298ab94c083036c6da8ed`, not the later authentication commit. A previous manual deployment request was rejected with HTTP 402 because the Vercel daily deployment API quota had been reached. Do not claim the latest auth changes are live until a deployment with the correct SHA is verified.

## Real user testing — not complete

- [ ] Conduct at least three genuine participant sessions if required by the rubric.
- [ ] Record actual task outcomes for each participant (Pass / Partial / Fail / Not tested / Not available).
- [ ] Record observed blockers separately from opinions and suggestions.
- [ ] Anonymize notes and link findings to Product Backlog decisions.

The user-testing script is a protocol, not evidence that sessions happened. Firebase Authentication account records prove account activity only; they do not prove task completion. Positive paraphrases do not prove a task passed. Do not report simulated or fabricated feedback as real.

## Scrum process and Jira — not reconciled

The Jira project contains 24 issues (5 Epics, 15 Stories, 4 Tasks). In the latest project-wide issue snapshot inspected on 6 December, all 24 were To Do and unassigned. Do not bulk-transition issues to Done or invent assignees.

- [ ] Reconcile issue statuses against work actually completed and demonstrated.
- [ ] Confirm owners with the team, then update Jira assignees.
- [ ] Reconcile sprint records: Jira showed all six sprints as Future, including earlier sprints whose scheduled dates had passed.
- [ ] Confirm Sprint 3 Product Owner and Scrum Master rotation and record the actual role holders in `docs/project/team-roles.md`.
- [ ] Confirm team membership and TA approval evidence for SW-20.
- [ ] Record actual team review/approval of project vision, backlog priorities/estimates, and Definition of Done (SW-21 to SW-23).

## Sprint ceremony evidence

- [ ] Complete Sprint 3 Review minutes with actual date, attendees, demonstrated stories, acceptance decisions, user feedback and evidence.
- [x] Sprint 4 retrospective meeting occurrence was confirmed by the project owner on 6 December 2026.
- [ ] Complete Sprint 4 retrospective minutes with actual date, facilitator, attendees, Start/Stop/Continue notes, lessons and action owners/due dates.
- [ ] Resolve date discrepancy: Jira scheduled Sprint 4 for 13–19 December 2026, while the project owner reported its retrospective meeting had already occurred on 6 December. Confirm whether the meeting was early or sprint labeling/scheduling needs correction.

## Final release / discussion gate

The project should be presented as **implementation and automated CI substantially prepared, but not fully accepted/released** until the deployment, Firebase, manual smoke-test, real-user, ceremony and Jira evidence above is completed. Keep issue status and acceptance claims aligned with actual evidence.
