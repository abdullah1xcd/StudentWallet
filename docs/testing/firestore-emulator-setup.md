# Firestore Emulator Setup

StudentWallet loads `firestore.rules` into the Firestore Emulator on `127.0.0.1:8085`. The emulator is isolated from production Firebase.

## Run the security-rule integration tests

Prerequisites: Bun and Java 21 or newer. Firebase CLI and `@firebase/rules-unit-testing` are development dependencies.

```bash
bun install
bun run test:rules
```

The script starts the emulator with demo project ID `demo-studentwallet-rules`, runs `src/test/firestore.emulator.test.ts`, and shuts the emulator down. No production credentials or database are used.

For manual startup: `bunx firebase emulators:start --only firestore --project demo-studentwallet-rules`. It listens on `127.0.0.1:8085`.

The emulator-backed suite checks unauthenticated denial, owner profile access, cross-user profile isolation, valid and invalid transactions, cross-user transaction isolation, budget validation, and profile-root deletion. The standard `bun run test` excludes this suite because it requires the emulator; CI runs both suites separately and sets up Java 21.
