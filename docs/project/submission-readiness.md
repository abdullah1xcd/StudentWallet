# StudentWallet — Submission Readiness (2026-12-05)

This checklist records repository and Jira evidence available on 2026-12-05. It is a status report, not a claim that every course requirement has been completed. Compare it with the instructor's latest rubric before submission.

## Verified technical work

- [x] Public GitHub repository and deployed Vercel application are present.
- [x] Vitest domain-level acceptance checks cover adding a valid expense, rejecting non-positive amounts, editing without duplication, the 80% warning, and exceeding 100%.
- [x] GitHub Actions CI runs frozen Bun installation, Vitest, TypeScript checking, and the production build.
- [x] CI passed for the latest auth error-handling commit `32aaed0`.
- [x] Vercel reported a successful deployment for `32aaed0`.
- [x] Reviewed Week 5 quality PR #2 was merged to `main` as `928afc4`.
- [x] Superseded authentication PR #1 was closed with an explanation. Its old login-page variant was not merged because it would overwrite the current Google-only login flow.
- [x] Automated testing scope and limitations are documented.
- [x] User-testing procedure is documented.
- [x] Three fictional reviews are stored separately as demo-only content and explicitly are not evidence of real user testing.
- [x] AI-assisted work performed on 2026-12-05 is recorded in `docs/ai-log.md`.

## Items that remain incomplete or require team evidence

### Real user testing

- [ ] Three real participants have tested the deployed application.
- [ ] Their actual task results, feedback, dates, and anonymous participant codes are recorded in `docs/project/feedback.md` or `docs/user-feedback.md`.
- [ ] The backlog has been reviewed and reprioritized based on the actual feedback.

The fictional examples in `docs/demo/sample-user-reviews.md` do not satisfy this requirement.

### Scrum process and Jira

Jira was checked on 2026-12-05. The project contains 23 issues: 4 Epics, 15 Stories, and 4 Tasks. All 23 are currently `To Do` and unassigned. Sprint 0, Sprint 1, and Sprint 2 are still marked `Future` even though their scheduled end dates have passed. Sprint 3 and Sprint 4 are also marked `Future`, which is consistent with their scheduled dates at the time of this report.

- [ ] Team reviews every Jira issue and records the real status.
- [ ] Team assigns actual owners; no ownership is inferred from job titles or commits.
- [ ] Sprint 0–2 states and dates are reconciled with what actually happened.
- [ ] Sprint 3 PO/SM rotation is agreed and recorded in `docs/project/team-roles.md`.
- [ ] TA approval and team membership/account verification for SW-20 are recorded.
- [ ] Project vision review for SW-21 is confirmed.
- [ ] Backlog review and estimates for SW-22 are confirmed with the team.
- [ ] Sprint 0 Definition of Done and repository setup task SW-23 are accepted by the team.

Do not bulk-transition Jira issues to Done based only on the presence of application features or documentation.

### Sprint evidence

- [ ] Actual Sprint Review outcomes are recorded.
- [ ] Sprint 4 retrospective is completed with attendees, Start/Stop/Continue, owners, and due dates.
- [ ] Velocity and burndown are populated from actual Jira sprint reports, not estimates or invented points.
- [ ] Sprint role rotation and story ownership are confirmed by the team.

### Testing depth

Current automated checks are not full UI or backend integration coverage.

- [ ] Add a real Cucumber/Gherkin runner and step definitions if required by the course rubric. The existing `.feature` files are specifications; the five domain checks currently run under Vitest.
- [ ] Configure Firebase Emulator and run actual Firestore rules integration tests. The current rules tests are static source-contract checks.
- [ ] Add browser/UI tests if required by the rubric.
- [ ] Add a compatible Vitest coverage provider, regenerate `bun.lock`, and enforce the required coverage threshold only after CI reports it.

### Release

- [ ] Complete the real-user feedback and team review requirements.
- [ ] Resolve the Jira and sprint evidence above.
- [ ] Run final smoke tests against the production deployment.
- [ ] Obtain team approval before creating the `v1.0` tag/release.

## Evidence links

- Repository: https://github.com/abdullah1xcd/StudentWallet
- Production application: https://student-wallet-seven.vercel.app/
- Latest CI run: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47566127203
- Latest deployment: https://vercel.com/haroon15/student-wallet/9Ev1KrhvPfy9uQfgncmmB4vCQVaC
- Merged Week 5 PR: https://github.com/abdullah1xcd/StudentWallet/pull/2
- Closed superseded auth PR: https://github.com/abdullah1xcd/StudentWallet/pull/1

## Important

A green CI run and successful deployment establish technical build/deploy status only. They do not prove that every backlog story is accepted, that three real users tested the app, or that Scrum ceremonies and role rotation took place.
