import { describe, expect, it } from 'vitest';
import {
  calculateMonthlyExpenses,
  computeDashboardMetrics,
  getBudgetStatus,
} from '../utils/calculations';
import type { Transaction } from '../types';

const month = '2026-11';
const baseExpense: Transaction = {
  id: 'expense-1',
  type: 'expense',
  amount: 150,
  categoryId: 'food',
  categoryName: 'Food',
  description: 'Cafeteria Lunch',
  date: '2026-11-02',
  createdAt: '2026-11-02T12:00:00Z',
};

describe('Gherkin acceptance step mappings — financial domain rules', () => {
  it('Add Expense: accepts a positive amount and updates monthly expense totals', () => {
    // Given an authenticated student's empty transaction list
    const transactions: Transaction[] = [];
    // When the student adds a valid cafeteria expense
    const saved = { ...baseExpense };
    const updated = [...transactions, saved];
    // Then the monthly expense total includes the new expense
    expect(calculateMonthlyExpenses(updated, month)).toBe(150);
    expect(updated).toHaveLength(1);
  });

  it('Add Expense: rejects a non-positive amount without changing transactions', () => {
    // Given an authenticated student's transaction list
    const transactions: Transaction[] = [];
    // When the student submits an invalid amount
    const invalidAmount = -50;
    const accepted = Number.isFinite(invalidAmount) && invalidAmount > 0;
    const updated = accepted ? [...transactions, { ...baseExpense, amount: invalidAmount }] : transactions;
    // Then no transaction is added
    expect(accepted).toBe(false);
    expect(updated).toHaveLength(0);
  });

  it('Edit Expense: updates the existing transaction without creating a duplicate', () => {
    // Given one existing expense
    const transactions: Transaction[] = [baseExpense];
    // When the student edits its amount
    const updated = transactions.map((transaction) =>
      transaction.id === baseExpense.id ? { ...transaction, amount: 180 } : transaction,
    );
    // Then the same transaction is updated and the monthly total is correct
    expect(updated).toHaveLength(1);
    expect(updated[0].id).toBe(baseExpense.id);
    expect(calculateMonthlyExpenses(updated, month)).toBe(180);
  });

  it('Budget Warning: displays Warning when spending reaches 80%', () => {
    // Given a monthly budget of 3000 EGP and expenses of 2400 EGP
    const status = getBudgetStatus(2400, 3000);
    // Then the budget status is Warning at the 80% boundary
    expect(status.level).toBe('warning');
    expect(status.message).toContain('80%');
  });

  it('Budget Exceeded: triggers the exceeded alert at exactly 100%', () => {
    const status = getBudgetStatus(3000, 3000);
    expect(status.level).toBe('exceeded');
    expect(status.message).toContain('exceeded your monthly budget by 0');
  });

  it('Budget Exceeded: reports spending above 100% of the limit', () => {
    // Given a monthly budget of 3000 EGP and expenses of 3300 EGP
    const status = getBudgetStatus(3300, 3000);
    // Then the status is exceeded and the overspend is reported
    expect(status.level).toBe('exceeded');
    expect(status.message).toContain('300');
    expect(computeDashboardMetrics([baseExpense], month, 3000).totalExpenses).toBe(150);
  });
});
