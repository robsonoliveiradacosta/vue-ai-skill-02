import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import App from '../App.vue'

const categoryResponse = {
  trivia_categories: [
    { id: 9, name: 'General Knowledge' },
    { id: 17, name: 'Science & Nature' },
  ],
}

const questionResponse = {
  response_code: 0,
  results: [
    {
      category: 'Science &amp; Nature',
      type: 'multiple',
      difficulty: 'easy',
      question: 'What is H2O better known as?',
      correct_answer: 'Water',
      incorrect_answers: ['Salt', 'Oxygen', 'Hydrogen'],
    },
  ],
}

describe('App', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    fetchMock.mockImplementation(async (input) => {
      const url = String(input)

      if (url.includes('api_category.php')) {
        return new Response(JSON.stringify(categoryResponse), { status: 200 })
      }

      if (url.includes('api.php')) {
        return new Response(JSON.stringify(questionResponse), { status: 200 })
      }

      throw new Error(`Unhandled request: ${url}`)
    })

    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads topics and completes a quiz round', async () => {
    const wrapper = mount(App)

    await flushPromises()

    expect(wrapper.text()).toContain('General Knowledge')
    expect(wrapper.text()).toContain('Dark mode')

    await wrapper.get('.theme-button').trigger('click')

    expect(wrapper.attributes('data-theme')).toBe('dark')
    expect(wrapper.text()).toContain('Light mode')

    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.text()).toContain('What is H2O better known as?')

    const correctOption = wrapper
      .findAll('button')
      .find((button) => button.text() === 'Water')

    expect(correctOption).toBeDefined()

    await correctOption?.trigger('click')

    expect(wrapper.text()).toContain('Correct.')

    await wrapper.get('.next-button').trigger('click')

    expect(wrapper.text()).toContain('Session complete. You scored 1 out of 1.')
    expect(wrapper.get('.status-button').text()).toContain('Build another quiz')
  })
})
