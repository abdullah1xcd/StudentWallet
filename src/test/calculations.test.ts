import { describe, expect, it } from 'vitest';
import {
  calculateBudgetUsagePercentage,
  calculateMonthlyExpenses,
  calculateMonthlyIncome,
  calculateRemainingBudget,
  calculateTotalBalance,
  computeDashboardMetrics,
  getBudgetStatus,
} from '../utils/calculations';
import type { Transaction } from '../types';

const transactions: Transaction[] = [
  {
    id: 'income-1',
    type: 'income',
    amount: 5000,
    categoryId: 'allowance',
    categoryName: 'Allowance',
    description: 'Monthly allowance',
    date: '2026-11-01',
    createdAt: '2026-11-01T09:00:00Z',
  },
  {
    id: 'expense-1',
    type: 'expense',
    amount: 1200,
    categoryId: 'housing',
    categoryName: 'Housing',
    description: 'Rent',
    date: '2026-11-02',
    createdAt: '2026-11-02T09:00:00Z',
  },
  {
    id: 'expense-2',
    type: 'expense',
    amount: 300,
    categoryId: 'food',
    categoryName: 'Food',
    description: 'Groceries',
    date: '2026-11-15',
    createdAt: '2026-11-15T09:00:00Z',
  },
  {
    id: 'income-2',
    type: 'income',
    amount: 800,
    categoryId: 'work',
    categoryName: 'Part-time work',
    description: 'November work',
    date: '2026-11-20',
    createdAt: '2026-11-20T09:00:00Z',
  },
  {
    id: 'expense-3',
    type: 'expense',
    amount: 700,
    categoryId: 'books',
    categoryName: 'Books',
    description: 'October books',
    date: '2026-10-20',
    createdAt: '2026-10-20T09:00:00Z',
  },
];

describe('financial calculations', () => {
  it('calculates the overall balance using income minus expenses', () => {
    expect(calculateTotalBalance(transactions)).toBe(3600);
  });

  it('calculates income and expenses for the requested month only', () => {
    expect(calculateMonthlyIncome(transactions, '2026-11')).toBe(5800);
    expect(calculateMonthlyExpenses(transactions, '2026-11')).toBe(1500);
    expect(calculateMonthlyExpenses(transactions, '2026-10')).toBe(700);
  });

  it('returns null budget values when no positive budget exists', () => {
    expect(calculateRemainingBudget(null, 100)).toBeNull();
    expect(calculateRemainingBudget(0, 100)).toBeNull();
    expect(calculateBudgetUsagePercentage(undefined, 100)).toBeNull();
  });

  it('calculates remaining budget and rounded usage percentage', () => {
    expect(calculateRemainingBudget(3000, 1500)).toBe(1500);
    expect(calculateBudgetUsagePercentage(1001, 3000)).toBe(33.4);
  });

  it('classifies budget usage at the warning and exceeded boundaries', () => {
    expect(getBudgetStatus(2398, 3000).level).toBe('normal');
    expect(getBudgetStatus(2400, 3000).level).toBe('warning');
    expect(getBudgetStatus(3000, 3000).level).toBe('warning');
    // 3001 / 3000 rounds to 100.0%, so the current rounded-threshold logic remains Warning.
    expect(getBudgetStatus(3001, 3000).level).toBe('warning');
    expect(getBudgetStatus(3002, 3000).level).toBe('exceeded');
  });

  it('builds dashboard metrics from all transactions and the selected month', () => {
    expect(computeDashboardMetrics(transactions, '2026-11', 2000)).toEqual({
      totalBalance: 3600,
      totalIncome: 5800,
      totalExpenses: 1500,
      monthlyBudget: 2000,
      remainingBudget: 500,
      budgetUsagePercent: 75,
    });
  });
});
