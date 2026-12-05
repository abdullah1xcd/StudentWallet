# Firestore Emulator Setup

StudentWallet now has a root `firebase.json` that points the Firestore Emulator at the repository's `firestore.rules` file and uses port `8080`.

## Start the local emulator

Prerequisites:
- Firebase CLI installed and available as `firebase`.
- A Java runtime supported by the installed Firebase Emulator Suite.

From the repository root:

```bash
firebase emulators:start --only firestore
```

The emulator listens on `127.0.0.1:8080`. This is a local test service; it does not deploy rules or modify the production Firestore database.

## Integration-test work still required

The configuration alone does not execute security-rule tests. To complete that work:

1. Add compatible dev dependencies for `@firebase/rules-unit-testing` and the Firebase CLI, updating `package.json` and regenerating `bun.lock` with Bun.
2. Add a test harness that initializes the rules test environment with the project's Firestore rules and connects to the local emulator.
3. Test at least:
   - unauthenticated users cannot read or write user data;
   - a signed-in user can access their own allowed documents;
   - a user cannot read or write another user's documents;
   - invalid transaction amounts and invalid budget fields are rejected;
   - valid owner transactions and budgets are accepted.
4. Run the integration suite in CI with the emulator and confirm the workflow is green.

Do not use production Firebase credentials or the production Firestore database for these tests. Use the emulator's demo/test project ID.

## Current status

- [x] Emulator configuration committed in `firebase.json`.
- [ ] Firebase CLI and rules-unit-testing dependencies installed and lockfile regenerated.
- [ ] Executable emulator-backed rules tests implemented.
- [ ] CI starts the emulator and runs the integration tests successfully.
