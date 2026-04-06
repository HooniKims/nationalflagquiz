import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('quiz fits within one mobile viewport without document scroll', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '전체 퀴즈' }).click();

  const metrics = await page.evaluate(() => ({
    innerHeight: window.innerHeight,
    scrollHeight: document.documentElement.scrollHeight
  }));

  expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.innerHeight + 1);
  await expect(page.locator('[data-flag-image]')).toBeVisible();
  await expect(page.getByRole('button', { name: '정답 보기' })).toBeVisible();
});
