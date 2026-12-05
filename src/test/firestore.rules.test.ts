import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const rules = readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf8');

describe('Firestore rules source contract (static checks)', () => {
  it('keeps a global default-deny rule', () => {
    expect(rules).toMatch(/match \/\{document=\*\*\} \{\s*allow read, write: if false;/);
  });

  it('requires an authenticated owner for user profile access', () => {
    expect(rules).toContain('request.auth.uid == userId');
    expect(rules).toMatch(/match \/users\/\{userId\} \{[\s\S]*?allow get: if isOwner\(userId\)/);
  });

  it('validates transaction amounts and allowed transaction types', () => {
    expect(rules).toContain("data.type == 'income' || data.type == 'expense'");
    expect(rules).toContain('data.amount > 0');
  });

  it('restricts transaction reads and writes to the owning user', () => {
    expect(rules).toMatch(/match \/transactions\/\{transactionId\} \{[\s\S]*?allow get, list: if isOwner\(userId\)/);
    expect(rules).toMatch(/allow create: if isOwner\(userId\)[\s\S]*?isValidTransaction\(incoming\(\)\)/);
    expect(rules).toMatch(/allow update: if isOwner\(userId\)[\s\S]*?isValidTransaction\(incoming\(\)\)/);
  });

  it('validates budget amount, month, and year constraints', () => {
    expect(rules).toContain('data.amount > 0');
    expect(rules).toContain('data.month >= 1 && data.month <= 12');
    expect(rules).toContain('data.year >= 2000 && data.year <= 2100');
  });
});
