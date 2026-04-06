import { test, expect } from '@playwright/test';

test('home screen shows the dedication and entry buttons', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: '세계 국기 퀴즈' })).toBeVisible();
  await expect(page.getByText('For S.Y')).toBeVisible();
  await expect(page.getByRole('button', { name: '전체 퀴즈' })).toBeVisible();
  await expect(page.getByRole('button', { name: '대륙별 퀴즈' })).toBeVisible();
});
