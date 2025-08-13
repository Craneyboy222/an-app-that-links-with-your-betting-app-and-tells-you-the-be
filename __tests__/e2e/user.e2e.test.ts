import { test, expect } from '@playwright/test';

test.describe('User Dashboard and Bets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/api/v1/auth/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePass123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should display active bets on dashboard', async ({ page }) => {
    await page.goto('/dashboard');
    const bets = await page.$$('.bet-item');
    expect(bets.length).toBeGreaterThan(0);
  });

  test('should allow adding a new bet', async ({ page }) => {
    await page.goto('/api/v1/bets');
    await page.fill('#bet-details', JSON.stringify({ team: 'Team A', amount: 100 }));
    await page.click('button[type="submit"]');
    await expect(page.locator('.notification')).toHaveText('Bet added successfully');
  });

  test('should fetch recommendations', async ({ page }) => {
    await page.goto('/api/v1/recommendations');
    const recommendations = await page.$$('.recommendation-item');
    expect(recommendations.length).toBeGreaterThan(0);
  });
});