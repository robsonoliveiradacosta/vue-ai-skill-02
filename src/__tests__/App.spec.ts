import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import App from '../App.vue'

const fetchMock = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        results: [
          {
            id: 1,
            title: 'Test Movie',
            overview: 'Test overview',
            poster_path: null,
            backdrop_path: null,
            release_date: '2024-01-01',
            vote_average: 8.1,
            popularity: 100,
            original_language: 'en',
            adult: false,
          },
        ],
      }),
  }),
) as MockedFetch

type MockedFetch = typeof fetch & ReturnType<typeof vi.fn>

describe('App', () => {
  it('renders the trending movies experience', async () => {
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mount(App)
    await new Promise((resolve) => setTimeout(resolve, 0))
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Trending Movies')
    expect(wrapper.text()).toContain('Explore the titles people are watching right now')

    vi.unstubAllGlobals()
  })
})
