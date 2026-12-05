# Firestore Emulator Setup

StudentWallet's root `firebase.json` points the Firestore Emulator at the repository's `firestore.rules` file and uses port `8080`.

## Prerequisites

- Bun and the repository's locked dependencies.
- Firebase CLI (installed temporarily in CI).
- Java 21 or another version supported by the installed Firebase Emulator Suite.

## Run the security-rule integration tests

From the repository root:

```bash
bun add --no-save @firebase/rules-unit-testing firebase-tools
bun run test:rules
```

The test script starts the Firestore Emulator for the demo project ID `demo-studentwallet`, runs `src/test/firestore-emulator.test.ts`, and shuts the emulator down when the command exits.

To start the emulator manually for inspection:

```bash
firebase emulators:start --only firestore --project demo-studentwallet
```

The emulator listens on port `8080`. This is a local test service; it does not deploy rules or modify production Firestore.

## Current integration-test coverage

The six emulator-backed tests verify:
- Unauthenticated users cannot read or write protected user data.
- An authenticated user can create and read their own profile.
- Users cannot access another user's profile or transactions.
- Valid owner transactions are accepted.
- Zero or negative transaction amounts are rejected.
- Valid budgets are accepted and invalid budget fields are rejected.

The CI workflow installs the rules-unit-testing library and Firebase CLI temporarily, installs Java 21, and runs `bun run test:rules`. These checks use the demo project and do not use production credentials.

## Safety

Never use production Firebase credentials or the production Firestore database for these tests. Use the emulator's demo/test project ID. The emulator suite verifies Firestore Security Rules; it does not prove that every production Firebase Console provider setting is enabled.
