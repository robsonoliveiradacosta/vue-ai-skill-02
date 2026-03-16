import { test, expect } from '@playwright/test'

test('starts and completes a quiz', async ({ page }) => {
  await page.route('https://opentdb.com/api_category.php', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        trivia_categories: [{ id: 9, name: 'General Knowledge' }],
      }),
    })
  })

  await page.route('https://opentdb.com/api.php**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        response_code: 0,
        results: [
          {
            category: 'General Knowledge',
            type: 'multiple',
            difficulty: 'easy',
            question: 'Which planet is known as the Red Planet?',
            correct_answer: 'Mars',
            incorrect_answers: ['Venus', 'Jupiter', 'Mercury'],
          },
        ],
      }),
    })
  })

  await page.goto('/')

  await expect(page.getByRole('heading', { name: /sharper quiz session/i })).toBeVisible()
  await expect(page.getByRole('option', { name: 'General Knowledge' })).toBeVisible()

  await page.getByRole('button', { name: 'Start quiz' }).click()

  await expect(page.getByRole('heading', { name: /red planet/i })).toBeVisible()

  await page.getByRole('button', { name: 'Mars' }).click()
  await page.getByRole('button', { name: 'Next question' }).click()

  await expect(page.getByText('Session complete. You scored 1 out of 1.')).toBeVisible()
})
