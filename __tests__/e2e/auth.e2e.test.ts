import { test, expect } from '@playwright/test';

test.describe('User Authentication', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/api/v1/auth/register');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePass123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should login an existing user', async ({ page }) => {
    await page.goto('/api/v1/auth/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePass123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should prevent access to dashboard without login', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL('/api/v1/auth/login');
  });
});