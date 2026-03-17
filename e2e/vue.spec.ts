import { test, expect } from '@playwright/test'

test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText(
    'Launch products with a sharper story and a stronger call to action.',
  )
  await expect(page.getByRole('link', { name: 'Start free trial' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Book a demo' })).toBeVisible()
})
