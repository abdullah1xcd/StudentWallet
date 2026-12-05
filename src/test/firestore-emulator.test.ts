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
  await testEnv.clearFirestore();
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
    const db = testEnv.authenticatedContext('alice').firesto...[truncated]