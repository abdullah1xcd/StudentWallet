# StudentWallet — Dr Cherry Discussion Preparation Guide

**Course:** SET 312 — Agile Software Engineering  
**Project:** StudentWallet — Team 10, g2/1

> This guide is based on the documented StudentWallet implementation and the discussion topics identified by the team. Use the instructor's exact question sheet if it differs. Each member must replace examples with their own real story, code, pull request, and commit.

## Before the discussion: every member

Be ready to explain the product problem, target users, MVP, one story you personally contributed to, its acceptance criteria, implementation, commit/PR, tests, and limitations. Every member should also understand DoD, estimation, velocity, retrospectives, CI, Gherkin, deployment/rollback, and responsible AI use.

## Q1 — Explain your delivered user story

Use this structure:
- Story: As a [user], I want [capability], so that [value].
- Why it matters to a university student.
- Acceptance criteria agreed by the team.
- What you personally implemented or reviewed.
- Evidence: file path, pull request, commit, test.
- Remaining limitation, if any.

Do not infer story ownership from Scrum titles. The team-role document says all four members share development, testing, review, and integration. Actual story ownership must be confirmed with the team and Jira.

## Q2 — Acceptance criteria and behavior

Acceptance criteria are observable conditions that determine whether a story meets the agreed requirement.

Example for adding an expense:
- Amount must be greater than zero.
- Date and category are supplied.
- Expense is saved under the authenticated user's data path.
- Transaction appears in history and updates totals.
- Invalid amounts are rejected with a clear message.

Explain actual UI behavior and distinguish client-side validation from Firestore Security Rules.

## Q3 — Code design, commit, and tests

Be ready to show the relevant React component/page, service or data-access function, shared calculation/validation utility, Firestore rule, test file, and commit/PR.

Explain why logic is separated into components, services, and reusable calculation functions. Do not attribute another member's commit to yourself.

## Q4 — Definition of Done

StudentWallet's documented DoD requires:
- Acceptance criteria agreed and passed.
- Code committed through a pull request and reviewed by another member.
- TypeScript check, relevant tests, and production build pass.
- No known critical defect in changed functionality.
- Responsive behavior and understandable validation/error states.
- Jira status, PR, tests, and documentation evidence updated.

A story is not Done just because code exists or CI is green. Verify acceptance criteria and update Jira accurately.

## Q5 — Estimation, Planning Poker, and velocity

- Story points are relative estimates of complexity, effort, and testing—not hours.
- Planning Poker lets team members estimate independently, discuss differences, and agree an estimate.
- Velocity is the sum of points for stories accepted as Done in a sprint.
- Burndown tracks remaining work over time.

The backlog estimates are proposed estimates documented in the Product Backlog. Historical completed points and daily burndown data are not recorded. Do not invent velocity figures.

## Q6 — Sprint Retrospective

A retrospective inspects how the team worked and identifies improvements. It is not the Sprint Review.

Use Start / Stop / Continue:
- Start: one new practice to try.
- Stop: one ineffective practice to remove.
- Continue: one useful practice to retain.

For each action, record an owner, due date, and measurable verification.

**StudentWallet evidence status:** The project owner confirmed that the Sprint 4 retrospective meeting took place on 2026-12-06. The meeting date, facilitator, attendee list, actual discussion notes, decisions, and action owners have not yet been supplied. Jira schedules Sprint 4 for 13–19 December 2026, so the team must reconcile whether the retrospective was held early or whether the Jira sprint schedule/label is incorrect. Do not invent minutes or claim that the date discrepancy is resolved.

## Q7 — User feedback and product changes

Current evidence:
- Four Firebase Authentication account records were supplied by the project owner.
- Four positive feedback summaries were owner-confirmed paraphrases (three Very Good, one Good).
- The summaries are not verbatim quotations and do not prove that a participant completed an expense, budget, or report task.
- Three real participant task sessions are still required and must be documented using the real user-testing script.

Explain how genuine observations will be grouped, converted into backlog changes, prioritized, and linked to Jira. Never present fictional demo reviews as real feedback.

## Q8 — Continuous Integration and Red Build

CI automatically runs checks after a push or pull request. A Green Build means configured checks passed; a Red Build means one or more checks failed.

Latest verified evidence:
- Budget-boundary fix commit `ab83d7f` passed full CI run #128: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47575999240
- Email/password login page commit `a973365` passed CI run #131: https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576247283
- Email/password login and registration UI were added; browser form-visibility/navigation checks passed in run #140. The documentation updates passed in run #142. The latest auth UI is not yet confirmed on Vercel production because Vercel blocked the manual deployment request with its daily deployment API limit (HTTP 402).
- Checks include frozen Bun install, Playwright, Vitest, Cucumber, Firestore Emulator rules tests, scoped coverage, TypeScript, and Vite build.

A CI run for an earlier commit does not verify later changes. Check the run matching the latest commit before the discussion.

If CI fails: identify the failing step, reproduce locally where possible, fix the root cause, add/update a regression test if appropriate, and rerun CI. Do not bypass a failing quality gate without documenting an approved reason.

## Q9 — Gherkin: Given / When / Then

- Given: initial context.
- When: action performed.
- Then: expected observable result.

Example:
    Scenario: Reject a zero-value expense
      Given the student is authenticated
      When the student submits an expense with amount "0"
      Then the validation system should block the submission
      And no document should be created in Firestore

StudentWallet has five Cucumber scenarios and 26 steps. Important boundary: Cucumber step definitions use in-memory scenario state and production calculation functions; they do not write to live Firestore. Six separate Firestore Emulator tests exercise security rules.

## Q10 — Deployment and rollback

- Build command: bun run build.
- Production host: Vercel.
- Production deployment was verified READY for the budget-fix commit `ab83d7f`. The newer email/password authentication UI passed CI but is not yet deployed to production; a manual deployment request hit Vercel's daily API deployment limit (HTTP 402).
- A rollback restores a previously known-good production deployment; it does not mean deleting the current deployment.

Safe rollback outline:
1. Open StudentWallet in Vercel → Deployments.
2. Identify the last known-good deployment and confirm its commit.
3. Use Promote to Production (or the current equivalent in the Vercel dashboard).
4. Confirm the production alias points to the promoted deployment.
5. Smoke-test login, transaction navigation, budgets, reports, and critical routes.
6. Record incident details and follow-up fix.

No rollback execution is recorded. Do not claim one was performed.

## Q11 — AI usage and verification

Explain which AI tool was used, for what task, what output was retained, how a human reviewed it, which tests/build verified it, and what limitations remain.

The current AI log records work attributed to Abdullah on 2026-12-05. Other members must add only their own actual AI usage. AI-generated content must not be represented as human-authored or as real user feedback.

## Member-specific focus

### Abdullah Haroon — original Product Owner
- Product vision, target users, value proposition, MVP scope.
- Product Backlog, MoSCoW, INVEST, User Stories, acceptance criteria.
- Backlog ordering and acceptance/rejection of stories.
- Explain a real story and implementation evidence you personally contributed.
- Also prepare technical questions on React/Firebase architecture, security rules, tests, CI, and deployment.

### Hazem Youssef — original Scrum Master
- Scrum events, artifacts, facilitation, impediment removal.
- Sprint Planning vs Review vs Retrospective.
- Jira tracking, team coordination, estimation, velocity, burndown.
- Explain actual blockers and how the team handled them.
- Also prepare technical questions about the application and test pipeline.

### Mostafa Nabhan — Developer
- Prepare exact feature(s), components, services, tests, PRs, and commits you personally worked on.
- Explain React components, props/state, hooks, TypeScript, forms, validation, and responsive UI where relevant.
- Explain how your code interacts with Firebase and how you tested it.
- Do not claim a frontend-only or specific story assignment unless verified.

### Fady Atef — Developer
- Prepare exact feature(s), components, services, tests, PRs, and commits you personally worked on.
- Explain Firebase Authentication, Firestore data model, CRUD, Security Rules, and test boundaries where relevant.
- Explain unit, acceptance, emulator, and browser testing.
- Do not claim a backend-only or specific story assignment unless verified.

## Project facts to memorize

| Item | Verified project fact |
|---|---|
| Product | StudentWallet — student budgeting web app |
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS v4 |
| Backend | Firebase Authentication + Cloud Firestore |
| Hosting | Vercel |
| Default currency | EGP |
| Budget warning | 80% |
| Exceeded budget | 100% or more; takes precedence |
| Cucumber | 5 scenarios / 26 steps |
| Playwright | 10 public navigation/route/mobile tests |
| Firestore Emulator | 6 security-rule integration tests |
| Coverage | 80% threshold scoped to src/utils/calculations.ts, not whole app |
| Last fully verified auth UI CI | Run #140 passed on commit ce69c2f; production deployment is pending Vercel API quota reset |
| Jira | 24 issues inspected; all To Do and unassigned at last check |

## Final rehearsal checklist

- [ ] Each member can explain one personally delivered story with evidence.
- [ ] Each member can locate their code and commit.
- [ ] All members can explain the main application flows.
- [ ] All members can explain DoD, estimation, retrospective, CI, Gherkin, deployment, and AI verification.
- [ ] Real participant task evidence is collected, or honestly stated as pending.
- [ ] Jira reflects actual status and owners.
- [ ] Sprint 3 role rotation is agreed and recorded.
- [ ] Sprint 4 retrospective date and minutes are completed and the Jira date discrepancy is resolved.
- [ ] No fictional participant, meeting details, velocity, or rollback evidence is used.
