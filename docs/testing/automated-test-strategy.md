# StudentWallet Automated Test Strategy

## CI checks

The GitHub Actions workflow runs, on pushes to `main` and pull requests targeting `main`:

1. `bun install --frozen-lockfile`
2. `bun run test` (Vitest)
3. `bun run lint` (TypeScript type-check)
4. `bun run build` (Vite production build)

## Executable financial acceptance checks

`src/test/gherkin-acceptance.test.ts` contains executable Given/When/Then-style step mappings for the five MVP scenarios represented in the feature files:

- Valid expense amount updates the monthly expense total.
- Non-positive expense amount is rejected without adding a transaction.
- Editing an expense updates the existing item without duplicating it.
- 80% budget usage produces the Warning state.
- Spending above 100% produces the Exceeded state and reports the overspend.

These are **domain-level Vitest acceptance checks**, not a Cucumber/Gherkin runner. They validate the financial calculation and in-memory state rules only.

## Important integration-test limitations

The current tests do not prove that:
- A transaction is actually written to or read from Firestore.
- Firestore security rules accept/deny requests in the Firebase Emulator.
- The UI renders the exact toast or alert text in a browser.

`src/test/firestore.rules.test.ts` currently performs static source-contract checks against `firestore.rules`; it is not an Emulator integration test.

## Coverage threshold

The current CI workflow does not collect code coverage or enforce an 80% threshold. Vitest's coverage provider is not currently installed in the dependency manifest/lockfile. Add a compatible coverage provider and regenerate `bun.lock` before enabling a coverage threshold; do not claim the threshold is met until the CI report proves it.

## Next technical steps

1. Add a real Cucumber runner and step definitions if executable `.feature` files are required by the course rubric.
2. Configure Firebase Emulator and `@firebase/rules-unit-testing`, then test owner isolation, validation, and default-deny behavior against the running emulator.
3. Add browser-level tests for transaction creation/editing and budget alerts if UI behavior must be demonstrated.
4. Install a Vitest-compatible coverage provider, set the required threshold, and verify the generated CI coverage report.

## Current verified additions (December 5, 2026)

- Firebase Emulator integration suite: six executable tests covering unauthenticated denial, owner profile access, cross-user isolation, transaction amount validation, budget validation, and forged user paths. Run with `bun run test:rules`.
- Coverage enforcement: `bun run test:coverage` uses Vitest V8 and enforces 80% for statements, branches, functions, and lines in `src/utils/calculations.ts`. Latest isolated run measured 95.34% statements, 82.92% branches, 100% functions, and 95.23% lines. This is deliberately scoped to the financial calculation module; it is not whole-application coverage.
- GitHub Actions runs the Emulator suite and coverage threshold. CI run 47569142755 completed successfully.

- Cucumber runner: `bun run test:cucumber` executes five Gherkin scenarios (expense create/reject/edit and budget warning/exceeded) with 26 passing steps. These are domain-level acceptance tests using an in-memory scenario context and production calculation functions; they do not automate the browser or write to Firestore. Firestore authorization is covered separately by the Emulator suite.
