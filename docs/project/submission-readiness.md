# StudentWallet — Submission Readiness (2026-12-05)

This checklist records repository evidence available on 2026-12-05. It is a status report, not a claim that every course requirement has been completed. Compare it with the instructor's latest rubric.

## Verified technical work

- [x] Public GitHub repository and deployed Vercel application are present.
- [x] Vitest domain-level acceptance checks cover valid expense creation, non-positive amount rejection, editing without duplication, the 80% warning, and exceeding 100%.
- [x] GitHub Actions CI runs frozen Bun installation, Vitest, TypeScript checking, and the production build.
- [x] CI passed for auth error-handling commit `32aaed0`; the latest user-feedback documentation commit `cbbf534` also has a successful push workflow (run 47567148208).
- [x] Vercel reported a successful deployment for `32aaed0`.
- [x] Reviewed Week 5 quality PR #2 was merged to `main` as `928afc4`.
- [x] Superseded authentication PR #1 was closed with an explanation. Its older login-page variant was not merged because it would overwrite the current Google-only login flow; useful auth-state handling was applied to `main`.
- [x] Automated testing scope and limitations are documented.
- [x] User-testing procedure is documented.
- [x] Three fictional reviews are stored separately as demo-only content and are not treated as real feedback.
- [x] Four Firebase Authentication account records were supplied by the project owner, with creation and last-sign-in dates. The owner identified them as Google sign-ins; the supplied excerpt did not show the provider column, so this attribution is owner-reported.
- [x] Four positive feedback summaries (three Very Good, one Good) were confirmed by the project owner and recorded as paraphrases, not verbatim quotations.
- [x] AI-assisted work performed on 2026-12-05 is recorded in `docs/ai-log.md`.

## Items that remain incomplete or require team evidence

### Real user testing

- [x] Four owner-confirmed positive feedback summaries are recorded in `docs/user-feedback.md`.
- [ ] Three real participants' completed task results (e.g. adding/editing an expense, setting a budget, viewing a report) are recorded with dates and anonymous participant codes.
- [ ] Original feedback notes/messages, with personal information removed, are retained as supporting evidence where permitted.
- [ ] The backlog has been reviewed and reprioritized based on actual feedback.

**Evidence limitation:** Firebase Authentication registration records establish account creation/sign-in activity, not end-to-end task completion. The four feedback summaries are owner-confirmed paraphrases; they are not verbatim quotes or proof of specific tasks performed.

### Scrum process and Jira

Jira was checked on 2026-12-05. The project contains 23 issues: 4 Epics, 15 Stories, and 4 Tasks. At the last inspection all 23 were `To Do` and unassigned. Sprint 0, Sprint 1, and Sprint 2 were still marked `Future` despite their scheduled end dates having passed. Sprint 3 and Sprint 4 were also marked `Future`, consistent with their scheduled dates at the time of that inspection.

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

- [ ] Add a real Cucumber/Gherkin runner and step definitions if required by the course rubric. Existing `.feature` files are specifications; five domain checks currently run under Vitest.
- [x] Configure Firebase Emulator and add executable Firestore rules integration tests for auth, owner access, cross-user isolation, transaction validation, budget validation, and profile deletion. Run locally with `bun run test:rules`; CI runs the suite with Java 21.
- [ ] Add browser/UI tests if required by the rubric.
- [ ] Add a compatible Vitest coverage provider, regenerate `bun.lock`, and enforce the required coverage threshold only after CI reports it.

### Release

- [ ] Complete participant task testing and team review requirements.
- [ ] Resolve the Jira and sprint evidence above.
- [ ] Run final smoke tests against the production deployment.
- [ ] Obtain team approval before creating the `v1.0` tag/release.

## Evidence links

- Repository: https://github.com/abdullah1xcd/StudentWallet
- Production application: https://student-wallet-seven.vercel.app/
- Latest feedback documentation CI: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47567148208
- Merged Week 5 PR: https://github.com/abdullah1xcd/StudentWallet/pull/2
- Closed superseded auth PR: https://github.com/abdullah1xcd/StudentWallet/pull/1
- User feedback and Firebase registration evidence: https://github.com/abdullah1xcd/StudentWallet/blob/main/docs/user-feedback.md

## Important

A green CI run and successful deployment establish technical build/deploy status only. They do not prove that every backlog story is accepted, that participants completed specified workflows, or that Scrum ceremonies and role rotation took place.
