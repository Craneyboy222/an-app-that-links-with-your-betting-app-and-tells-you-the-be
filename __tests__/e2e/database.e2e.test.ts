import { chromium, Page } from 'playwright';

let page: Page;

beforeAll(async () => {
  const browser = await chromium.launch();
  page = await browser.newPage();
  await page.goto('http://localhost:3000');
});

afterAll(async () => {
  await page.close();
});

describe('Database E2E Tests', () => {
  test('User can sign up and see dashboard', async () => {
    await page.click('text=Sign Up');
    await page.fill('input[name="username"]', 'testUser');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');

    await page.waitForSelector('text=Dashboard');
    expect(await page.isVisible('text=Dashboard')).toBeTruthy();
  });
});