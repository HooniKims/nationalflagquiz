import { test, expect } from '@playwright/test';

test('user can pick a category, reveal an answer, and advance progress', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: '대륙별 퀴즈' }).click();
  await page.getByRole('button', { name: '아시아' }).click();

  await expect(page.getByRole('button', { name: '정답 보기' })).toBeVisible();
  await page.getByRole('button', { name: '정답 보기' }).click();

  await expect(page.locator('[data-answer-ko]')).not.toBeEmpty();
  await expect(page.locator('[data-answer-en]')).not.toBeEmpty();
  await expect(page.getByRole('button', { name: '다음 문제' })).toBeVisible();

  await page.getByRole('button', { name: '다음 문제' }).click();
  await expect(page.locator('[data-progress-value]')).toContainText('%');
});

test('retry button does not reset progress when the current flag image fails', async ({ page }) => {
  await page.route('**/flagcdn.com/*.svg', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: '전체 퀴즈' }).click();

  await expect(page.getByRole('button', { name: '다시 시도' })).toBeVisible();

  await page.unroute('**/flagcdn.com/*.svg');
  await page.getByRole('button', { name: '다시 시도' }).click();

  await expect(page.locator('[data-progress-value]')).toContainText('0%');
  await expect(page.locator('[data-flag-image]')).toBeVisible();
});
