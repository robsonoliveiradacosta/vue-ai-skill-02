import { expect, test } from '@playwright/test'

test('manages a task through the main flow', async ({ page }) => {
  await page.goto('/')
  const summary = page.getByLabel('Task summary')

  await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible()
  await expect(page.getByText('No tasks yet')).toBeVisible()

  await page.getByRole('textbox', { name: 'Task title' }).fill('Prepare sprint notes')
  await page.getByRole('button', { name: 'Add task' }).click()

  await expect(page.getByText('Prepare sprint notes')).toBeVisible()
  await expect(summary.getByText('1 total')).toBeVisible()
  await expect(summary.getByText('1 active')).toBeVisible()

  await page.getByRole('checkbox', { name: 'Mark Prepare sprint notes as completed' }).click()

  await expect(page.getByText('Done', { exact: true })).toBeVisible()
  await expect(summary.getByText('1 completed')).toBeVisible()

  await page.getByRole('button', { name: 'Delete Prepare sprint notes' }).click()

  await expect(page.getByText('No tasks yet')).toBeVisible()
})
