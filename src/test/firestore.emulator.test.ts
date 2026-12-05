import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, setDoc, Timestamp } from 'firebase/firestore';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

let env: RulesTestEnvironment;
const projectId = 'demo-studentwallet-rules';
const profile = { fullName: 'Student Wallet User', email: 'student@example.com', currency: 'EGP', createdAt: Timestamp.now() };
const transaction = { type: 'expense', amount: 125, categoryId: 'food', categoryName: 'Food', description: 'Lunch', date: '2026-12-05', createdAt: Timestamp.now() };
const budget = { amount: 3000, month: 12, year: 2026, createdAt: Timestamp.now() };

beforeAll(async () => {
  env = await initializeTestEnvironment({ projectId, firestore: { host: '127.0.0.1', port: 8085, rules: readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf8') } });
});
afterEach(async () => env.clearFirestore());
afterAll(async () => { if (env) await env.cleanup(); });

describe('Firestore security rules (emulator)', () => {
  it('denies unauthenticated profile and transaction access', async () => {
    const db = env.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'users/alice')));
    await assertFails(setDoc(doc(db, 'users/alice'), profile));
    await assertFails(getDocs(collection(db, 'users/alice/transactions')));
    await assertFails(setDoc(doc(db, 'users/alice/transactions/tx-1'), transaction));
  });
  it('allows an owner to create and read their profile', async () => {
    const db = env.authenticatedContext('alice').firestore();
    const ref = doc(db, 'users/alice');
    await assertSucceeds(setDoc(ref, profile));
    expect((await assertSucceeds(getDoc(ref))).data()?.email).toBe(profile.email);
  });
  it('denies cross-user profile reads and writes', async () => {
    await env.withSecurityRulesDisabled(async ctx => setDoc(doc(ctx.firestore(), 'users/alice'), profile));
    const db = env.authenticatedContext('bob').firestore();
    await assertFails(getDoc(doc(db, 'users/alice')));
    await assertFails(setDoc(doc(db, 'users/alice'), profile));
  });
  it('allows valid transactions and rejects zero or negative amounts', async () => {
    const db = env.authenticatedContext('alice').firestore();
    const ref = collection(db, 'users/alice/transactions');
    await assertSucceeds(setDoc(doc(ref, 'valid'), transaction));
    await assertSucceeds(getDocs(ref));
    await assertFails(setDoc(doc(ref, 'zero'), { ...transaction, amount: 0 }));
    await assertFails(setDoc(doc(ref, 'negative'), { ...transaction, amount: -50 }));
  });
  it('denies cross-user transaction reads, writes, and deletes', async () => {
    await env.withSecurityRulesDisabled(async ctx => setDoc(doc(ctx.firestore(), 'users/alice/transactions/tx-1'), transaction));
    const db = env.authenticatedContext('bob').firestore();
    const ref = doc(db, 'users/alice/transactions/tx-1');
    await assertFails(getDoc(ref));
    await assertFails(setDoc(doc(db, 'users/alice/transactions/tx-2'), transaction));
    await assertFails(deleteDoc(ref));
  });
  it('allows valid budgets and rejects invalid month and amount', async () => {
    const db = env.authenticatedContext('alice').firestore();
    const ref = collection(db, 'users/alice/budgets');
    await assertSucceeds(setDoc(doc(ref, 'valid'), budget));
    await assertFails(setDoc(doc(ref, 'bad-month'), { ...budget, month: 13 }));
    await assertFails(setDoc(doc(ref, 'bad-amount'), { ...budget, amount: 0 }));
  });
  it('prevents deletion of the profile root', async () => {
    const ref = doc(env.authenticatedContext('alice').firestore(), 'users/alice');
    await assertSucceeds(setDoc(ref, profile));
    await assertFails(deleteDoc(ref));
  });
});
