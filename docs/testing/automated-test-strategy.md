# StudentWallet Automated Test Strategy

## CI quality gate

The GitHub Actions workflow runs on pushes to `main` and pull requests targeting `main`:

1. Frozen Bun dependency installation.
2. Playwright browser end-to-end suite (Chromium).
3. Vitest unit and static Firestore-rule contract checks.
4. Cucumber/Gherkin acceptance scenarios.
5. Firebase Firestore Emulator security-rule integration tests.
6. V8 coverage threshold for the financial calculation module.
7. TypeScript type-check.
8. Vite production build.

## Playwright browser tests

`bun run test:e2e` runs ten browser tests:

- Landing page title, hero heading, and primary navigation.
- Landing page sign-in action opens the Google sign-in page.
- Registration page displays Google and email/password registration fields, plus sign-in navigation.
- Login page displays email/password sign-in, password reset, and Google sign-in controls.
- Unauthenticated visitors are redirected from dashboard, transactions, budgets, reports, categories, and settings to sign-in.
- Landing page primary content remains visible at a mobile viewport.

**Boundary:** these tests run against the local Vite development server in CI. They do not authenticate using a real Google account or verify authenticated expense/budget CRUD flows in the browser.

## Cucumber acceptance scenarios

`bun run test:cucumber` executes six Gherkin scenarios with 31 steps:

- Create a valid expense and update the monthly total.
- Reject a non-positive expense.
- Edit an existing expense without duplication.
- Show a warning at 80% budget usage.
- Show an exceeded state at exactly 100% and above.

Budget threshold classification now uses the unrounded expense-to-budget ratio, so display rounding cannot trigger 80% or 100% alerts prematurely.

These are domain-level acceptance checks using an in-memory scenario context and production calculation functions. They are not live Firestore or browser tests.

## Firestore Emulator integration

`bun run test:rules` executes six integration tests against the actual `firestore.rules` in the Firebase Emulator:

- Deny unauthenticated reads and writes.
- Allow an authenticated owner to create/read their profile.
- Deny cross-user profile and transaction access.
- Accept valid transactions and reject zero/negative amounts.
- Accept valid budgets and reject invalid month/year/amount.
- Prevent writing transactions under another user's path.

The emulator suite uses the demo project ID `demo-studentwallet` and does not write to production Firestore.

## Unit tests and coverage

Vitest tests cover calculations, dashboard metrics, budget thresholds, and static rule-source contracts.

`bun run test:coverage` enforces at least 80% statements, branches, functions, and lines for `src/utils/calculations.ts`. The previously recorded isolated V8 report measured 95.34% statements, 82.92% branches, 100% functions, and 95.23% lines. This is scoped to that module; it must not be described as 80% coverage of the entire application.

## Latest verified CI runs

- Run #128 (ID `47575999240`) passed on budget-fix commit `ab83d7f8883e8f4974d298ab94c083036c6da8ed`; all steps passed. [View run #128](https://github.com/abdullah1xcd/StudentWallet/actions/runs/47575999240).
- Run #133 (ID `47576393939`) passed after the registration sign-in link was restored. [View run #133](https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576393939).
- Run #140 passed on commit `ce69c2f` after adding browser assertions for email/password forms and correcting exact-label selectors. Run #142 also passed after the documentation updates. [View run #140](https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576660454) · [View run #142](https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576696682).

A passed run verifies only the commit it tested. Do not treat older green runs as verification of later changes.

## Previously verified CI baseline

GitHub Actions run 47570204637 completed successfully on 2026-12-05 for commit `a8f927020d9604416b73782d3186aa8a513e9654`. The recorded checks included ten Playwright tests, Vitest, Cucumber, six Firestore Emulator tests, scoped coverage, TypeScript checking, and the production build.

Subsequent documentation-only commits triggered additional CI runs. Check the live [GitHub Actions page](https://github.com/abdullah1xcd/StudentWallet/actions) for their current status before submission. Do not describe an in-progress run as passed.

## Remaining test scope

- Authenticated end-to-end CRUD flows require a dedicated test account and safe test data strategy; they are not covered by the current Playwright suite.
- Real participant usability testing and task-completion evidence must be gathered from actual participants.
- Production acceptance of the authenticated workflows must be performed by the project team.
