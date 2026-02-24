import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['Pixel 7 landscape'],
});

test('test', async ({ page }) => {
  await page.goto('https://m.facebook.com/');
  await page.getByRole('heading', { name: 'Facebook from Meta' }).click();
  await page.getByRole('button', { name: 'English (UK)' }).click();
  await page.getByRole('checkbox', { name: 'తెలుగు' }).click();
  await page.getByRole('button', { name: 'తెలుగు' }).click();
  await page.getByRole('checkbox', { name: 'English (UK)' }).click();
  await page.getByText('Mobile number or email addressMobile number or email address').click();
  await page.getByText('Get Facebook for Android and browse faster.English (UK)Mobile number or email').click();
});