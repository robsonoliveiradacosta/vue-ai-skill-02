import { test, expect } from '@playwright/test'

test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Trending Movies' })).toBeVisible()
  await expect(page.getByText('TMDB powered discovery')).toBeVisible()
})
