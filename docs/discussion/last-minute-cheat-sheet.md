# StudentWallet — Last-Minute Viva Cheat Sheet

**Course:** SET 312 — Agile Software Engineering  
**Project:** StudentWallet  
**Purpose:** Fast revision before the project discussion. Answers are concise prompts; each member should connect them to their own actual code and evidence.

## 1. Product and Agile

| Question | Short answer |
|---|---|
| What problem does StudentWallet solve? | It helps students record income and expenses, organize spending, set monthly budgets, and understand spending patterns. |
| Who is the target user? | University students who want a simple way to monitor personal spending in EGP. |
| What is the MVP? | The smallest usable product that delivers the core value: account access, transaction tracking, categories, budgets/alerts, and monthly summaries. |
| What is a User Story? | A requirement written from the user's perspective: As a [user], I want [capability], so that [benefit]. |
| What are Acceptance Criteria? | Testable conditions that define the expected behavior and help the team decide whether the story is acceptable. |
| What is INVEST? | Independent, Negotiable, Valuable, Estimable, Small, Testable. |
| What is MoSCoW? | Prioritization into Must have, Should have, Could have, and Won't have for now. |
| What is Definition of Done? | A shared quality checklist. Passing CI alone is not enough; acceptance criteria, review, tests, build, and Jira evidence must also be satisfied. |
| Review vs Retrospective? | Review inspects the product increment and gathers stakeholder feedback. Retrospective inspects the team's process and agrees improvements. |
| What is velocity? | The total story points of work actually accepted as Done in a sprint. Do not calculate it from planned points. |

## 2. Technical architecture

| Question | Short answer |
|---|---|
| What is the frontend stack? | React 19, TypeScript, Vite, and Tailwind CSS v4. |
| What does Firebase provide? | Firebase Authentication handles user identity; Cloud Firestore stores application data. |
| Why TypeScript? | It adds static type checking and helps catch incompatible data and API usage during development. |
| Why reusable components and utilities? | They reduce duplication, keep UI consistent, and make business logic easier to test. |
| How should user data be isolated? | Associate records with the authenticated user's UID and enforce access in Firestore Security Rules. UI route guards are not a security boundary. |
| What is the difference between authentication and authorization? | Authentication establishes who the user is; authorization determines what that user is allowed to access or change. |
| Why validate on both client and server/security layer? | Client validation improves usability; trusted backend validation and Security Rules prevent unauthorized or invalid writes even if the UI is bypassed. |

## 3. Budget logic — know these boundaries

- Let **spent** be the current month's eligible expense total and **limit** be the positive monthly budget.
- Usage ratio = spent / limit.
- Below 80%: no threshold warning.
- At or above 80% but below 100%: warning.
- At or above 100%: exceeded-budget alert; this state takes precedence over the 80% warning.
- Display rounding must not change the underlying threshold classification.
- Amounts are handled to two decimal places.

**Example for a 3,000 EGP budget:**

| Monthly spending | Expected state |
|---:|---|
| 2,399.99 EGP | Below warning threshold |
| 2,400.00 EGP | 80% warning |
| 2,999.99 EGP | 80% warning |
| 3,000.00 EGP | Exceeded-budget alert |
| 3,001.00 EGP | Exceeded-budget alert |

## 4. Testing and CI

| Question | Short answer |
|---|---|
| Unit test? | Tests one small function or unit in isolation, such as budget calculations. |
| Acceptance test? | Checks that behavior meets a user story's acceptance criteria. |
| End-to-end/browser test? | Exercises user-visible flows in a browser. |
| Firestore Emulator test? | Checks Firestore rules and access behavior against a local emulator, not the production database. |
| What is Gherkin? | A readable scenario format using Given (context), When (action), Then (expected result). |
| What does green CI mean? | The configured checks passed for that specific commit. It does not prove every feature works in production. |
| What should happen after red CI? | Inspect the failing job, identify the root cause, fix it, add a regression test if appropriate, and rerun the workflow. |

**Known testing boundaries:** The project guide records five Cucumber scenarios / 26 steps, six Firestore Emulator rules tests, and Playwright browser checks. Cucumber uses in-memory scenario state; it is not a live Firestore end-to-end test. Coverage is scoped to `src/utils/calculations.ts`, not the whole application.

## 5. Deployment and release

- Hosting provider: Vercel.
- Build command documented by the project: `bun run build`.
- Firebase Email/Password and Google providers must be enabled in Firebase Console.
- The deployed Vercel domain must be listed in Firebase Authentication authorized domains.
- After deployment, verify the actual deployed commit SHA and manually test registration, login, invalid credentials, password reset, protected routes, and core data flows.
- A green GitHub workflow does not automatically mean the latest commit is deployed.

**Known release limitation at the latest documented audit:** the latest authentication UI passed CI, but Vercel production was still on an older commit because the manual deployment API request had hit the daily quota. Verify the current deployment before making any release claim.

## 6. Scrum roles and personal contribution

For every feature you discuss, be ready to state:
1. The exact story and acceptance criteria.
2. What you personally designed, coded, tested, reviewed, or documented.
3. The relevant file path and commit/PR.
4. How you verified it.
5. What remains incomplete.

Do not claim work from another member. Do not assume that the original Product Owner or Scrum Master title proves current Sprint 3 role rotation. Confirm the current role holders with the team.

## 7. Honest status statements

Use these distinctions in the discussion:

- **Implemented:** code exists in the repository.
- **Automated-tested:** a named test or CI job passed on a specified commit.
- **Deployed:** the production deployment uses the specified commit.
- **Manually verified:** a person completed the specified test on the deployed app.
- **Accepted:** the Product Owner/stakeholder reviewed the result against acceptance criteria.
- **Done:** the team's Definition of Done is satisfied and Jira reflects the real state.

Never invent user feedback, meeting minutes, attendance, story ownership, velocity, or acceptance decisions. If evidence is missing, say what is missing and how the team will obtain it.
