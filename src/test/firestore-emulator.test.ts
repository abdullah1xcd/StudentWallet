import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const projectId = 'demo-studentwallet';
const emulatorAvailable = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
let testEnv: RulesTestEnvironment;

const validProfile = {
  fullName: 'Student Wallet User',
  email: 'student@example.test',
  currency: 'EGP',
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
};

const validTransaction = {
  type: 'expense',
  amount: 125,
  categoryId: 'food',
  categoryName: 'Food',
  description: 'Lunch',
  date: '2026-12-05',
  createdAt: new Date('2026-12-05T10:00:00.000Z'),
};

const validBudget = {
  amount: 3000,
  month: 12,
  year: 2026,
  createdAt: new Date('2026-12-01T00:00:00.000Z'),
};

beforeAll(async () => {
  if (!emulatorAvailable) return;
  const host = process.env.FIRESTORE_EMULATOR_HOST ?? '127.0.0.1:8080';
  const [hostName, portText] = host.split(':');
  testEnv = await initializeTestEnvironment({
    projectId,
    firestore: {
      host: hostName,
      port: Number(portText),
      rules: readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf8'),
    },
  });
});

beforeEach(async () => {
  if (testEnv) await testEnv.clearFirestore();
});

afterAll(async () => {
  if (testEnv) await testEnv.cleanup();
});

(emulatorAvailable ? describe : describe.skip)('Firestore security rules (Firebase Emulator)', () => {
  it('denies unauthenticated reads and writes', async () => {
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'users/alice')));
    await assertFails(setDoc(doc(db, 'users/alice'), validProfile));
  });

  it('allows an authenticated owner to create and read their profile', async () => {
    const db = testEnv.authenticatedContext('alice').firestore();
    await assertSucceeds(setDoc(doc(db, 'users/alice'), validProfile));
    const profile = await assertSucceeds(getDoc(doc(db, 'users/alice')));
    expect(profile.data()?.email).toBe('student@example.test');
  });

  it('denies access to another user profile and their transactions', async () => {
    const aliceDb = testEnv.authenticatedContext('alice').firestore();
    await assertSucceeds(setDoc(doc(aliceDb, 'users/alice'), validProfile));
    await assertSucceeds(
      setDoc(doc(aliceDb, 'users/alice/transactions/lunch_1'), validTransaction),
    );

    const bobDb = testEnv.authenticatedContext('bob').firestore();
    await assertFails(getDoc(doc(bobDb, 'users/alice')));
    await assertFails(getDoc(doc(bobDb, 'users/alice/transactions/lunch_1')));
    await assertFails(
      setDoc(doc(bobDb, 'users/alice/transactions/forbidden'), validTransaction),
    );
  });

  it('accepts valid owner transactions and rejects invalid amounts', async () => {
    const db = testEnv.authenticatedContext('alice').firestore();
    await assertSucceeds(
      setDoc(doc(db, 'users/alice/transactions/valid_1'), validTransaction),
    );
    await assertFails(
      setDoc(doc(db, 'users/alice/transactions/zero_1'), {
        ...validTransaction,
        amount: 0,
      }),
    );
    await assertFails(
      setDoc(doc(db, 'users/alice/transactions/negative_1'), {
        ...validTransaction,
        amount: -5,
      }),
    );
  });

  it('accepts valid budgets and rejects invalid month, year, and amount', async () => {
    const db = testEnv.authenticatedContext('alice').firestore();
    await assertSucceeds(
      setDoc(doc(db, 'users/alice/budgets/december_2026'), validBudget),
    );
    await assertFails(
      setDoc(doc(db, 'users/alice/budgets/invalid_month'), {
        ...validBudget,
        month: 13,
      }),
    );
    await assertFails(
      setDoc(doc(db, 'users/alice/budgets/invalid_year'), {
        ...validBudget,
        year: 1999,
      }),
    );
    await assertFails(
      setDoc(doc(db, 'users/alice/budgets/invalid_amount'), {
        ...validBudget,
        amount: 0,
      }),
    );
  });

  it('prevents a user from creating a transaction under another user path', async () => {
    const db = testEnv.authenticatedContext('bob').firestore();
    await assertFails(
      setDoc(doc(db, 'users/alice/transactions/forged'), validTransaction),
    );
  });
});
