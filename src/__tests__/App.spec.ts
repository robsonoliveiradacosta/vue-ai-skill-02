import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import App from '../App.vue'

const fetchMock = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        ok: true,
        error_code: 200,
        description: [
          {
            '#IMDB_ID': 'tt0133093',
            '#TITLE': 'Test Movie',
            '#YEAR': 1999,
            '#RANK': 10,
            '#ACTORS': 'Actor One, Actor Two',
            '#AKA': 'Test Movie (1999)',
            '#IMDB_URL': 'https://imdb.com/title/tt0133093',
            '#IMDB_IV': 'https://imdb.iamidiotareyoutoo.com/title/tt0133093',
            '#IMG_POSTER': 'https://example.com/poster.jpg',
          },
        ],
      }),
  }),
) as MockedFetch

type MockedFetch = typeof fetch & ReturnType<typeof vi.fn>

describe('App', () => {
  it('renders the movie search experience', async () => {
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mount(App)
    await new Promise((resolve) => setTimeout(resolve, 0))
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Search Movies')
    expect(wrapper.text()).toContain('Search the IMDb proxy catalog')
    expect(wrapper.text()).toContain('Test Movie')

    vi.unstubAllGlobals()
  })
})
