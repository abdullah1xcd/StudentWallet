import { test, expect } from '@playwright/test';

test('landing page loads and exposes the primary sign-in action', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(/StudentWallet/);
  await expect(page.getByRole('heading', { name: /Take Control of Your Student Finances/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Get Started with Google/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explore Features/i })).toBeVisible();
});

test('primary landing action opens the Google sign-in page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Get Started with Google/i }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Student Portal Sign In' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Continue with Google \/ Gmail/i })).toBeVisible();
  await expect(page.getByLabel('Email address')).toBeVisible();
  await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Sign in with email/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Forgot password/i })).toBeVisible();
});

test('registration page presents Google registration and sign-in navigation', async ({ page }) => {
  await page.goto('/register');
  await expect(page.getByRole('heading', { name: 'Create Student Account' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Sign Up with Google \/ Gmail/i })).toBeVisible();
  await expect(page.getByLabel('Full name')).toBeVisible();
  await expect(page.getByLabel('Email address')).toBeVisible();
  await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Confirm password', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Create account with email/i })).toBeVisible();
  await page.getByRole('link', { name: 'Sign in with Google' }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole('heading', { name: 'Student Portal Sign In' })).toBeVisible();
});

for (const route of ['/dashboard', '/transactions', '/budgets', '/reports', '/categories', '/settings']) {
  test(`unauthenticated visitor is redirected from ${route} to sign in`, async ({ page }) => {
    await page.goto(route);
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('heading', { name: 'Student Portal Sign In' })).toBeVisible();
  });
}

test('landing page remains usable at a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Take Control of Your Student Finances/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /Get Started with Google/i })).toBeVisible();
});
