# StudentWallet — Backlog Implementation Traceability

**Audit date:** 6 December 2026  
**Repository:** https://github.com/abdullah1xcd/StudentWallet  
**Latest verified CI:** Run #143 — https://github.com/abdullah1xcd/StudentWallet/actions/runs/47576853834

This maps Jira stories to source code. Code presence and passing automated tests are implementation evidence, not Product Owner acceptance. Jira statuses must not be changed to Done until the team demonstrates each story and records its actual acceptance decision.

| Jira | Scope | Implementation evidence | Verification available | Still required |
|---|---|---|---|---|
| SW-5 | Email/password auth | `src/services/authService.ts`, LoginPage, RegisterPage, ForgotPasswordPage | Browser form visibility/navigation; CI #140 | Firebase provider settings, deploy latest auth commit, real registration/login/reset and protected access |
| SW-6 | Google sign-in | `src/services/authService.ts`, LoginPage, RegisterPage | Google controls visible in browser tests | Real Google sign-in on production |
| SW-7–12 | Transaction CRUD/history/filter | `src/services/transactionService.ts`, `src/pages/TransactionsPage.tsx`, transaction components | Firestore Emulator rules, Cucumber expense scenarios, unit tests | Authenticated browser CRUD and filter demonstration |
| SW-13–14 | Default/custom categories | `src/services/categoryService.ts`, `src/pages/CategoriesPage.tsx`; category deletion checks usage via `isCategoryInUse` | Source review and Firestore rules suite | Authenticated create/edit/delete demo and in-use delete protection |
| SW-15 | Monthly budget | `src/services/budgetService.ts`, `src/pages/BudgetsPage.tsx`, BudgetModal | Budget validation/persistence code; CI #143 | Signed-in create/update/read/delete demo |
| SW-16 | 80% warning | `src/utils/calculations.ts`, budget UI, `features/budget_warnings.feature` | Gherkin and calculation tests; CI #143 | Demonstrate 80% warning in deployed UI |
| SW-17 | Alert at >=100% | `src/utils/calculations.ts`, calculation tests, `features/budget_warnings.feature` | Exact 100% and >100% cases; raw ratio used before display rounding; CI #143 | Demonstrate exact and above-100% behavior in deployed UI |
| SW-18 | Monthly category report | `src/services/reportService.ts`, `src/pages/ReportsPage.tsx`, chart components | Calculation/build/CI checks | Demonstrate report filters, category breakdown and comparison using authenticated data |
| SW-19 | CSV export | `src/utils/exportCsv.ts`, Transactions and Reports pages | TypeScript/build checks | Download and inspect CSV from a safe test account |

## Automated test boundaries

- Playwright checks public routes, auth-form visibility/navigation, unauthenticated route guards and mobile landing-page visibility. It does not authenticate a real Firebase user or prove authenticated CRUD.
- Cucumber scenarios use scenario state and application calculation functions; they are not live Firestore/browser end-to-end tests.
- Firebase Emulator tests use a demo project and verify Firestore rules; they do not verify Firebase Console provider settings or production credentials.
- The 80% coverage threshold is scoped to `src/utils/calculations.ts`, not the whole application.
- CI run #143 passed the repository workflow. Green CI does not prove production deployment or user acceptance.

## Release gate

1. Confirm Firebase Email/Password and Google providers and authorized domains.
2. Deploy the latest verified main commit to Vercel and confirm its SHA.
3. Smoke-test registration, login, reset, transaction CRUD, budgets, categories, reports and CSV using a dedicated safe account.
4. Collect genuine task outcomes from at least three real participants; do not fabricate feedback.
5. Complete Sprint 3 Review and Sprint 4 Retrospective with actual attendees, decisions and outcomes.
6. Confirm Sprint 3 PO/SM rotation with the team.
7. Update Jira status, assignee, sprint and PO acceptance only when supported by evidence.
