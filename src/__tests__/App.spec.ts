import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import App from '../App.vue'

const fetchMock = vi.fn((input: RequestInfo | URL) => {
  const url = String(input)

  if (url.includes('search?q=')) {
    return Promise.resolve({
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
    })
  }

  return Promise.resolve({
    ok: true,
    json: () =>
      Promise.resolve({
        ok: true,
        error_code: 200,
        imdbId: 'tt0133093',
        short: {
          url: 'https://www.imdb.com/title/tt0133093/',
          name: 'Test Movie',
          image: 'https://example.com/poster.jpg',
          description: 'A test movie description.',
          aggregateRating: {
            ratingValue: 8.7,
            ratingCount: 123456,
          },
          contentRating: 'PG-13',
          datePublished: '1999-03-31',
          genre: ['Action', 'Sci-Fi'],
          actor: [{ name: 'Actor One' }, { name: 'Actor Two' }],
          director: [{ name: 'Director One' }],
          trailer: {
            url: 'https://example.com/trailer',
            thumbnailUrl: 'https://example.com/trailer.jpg',
          },
          duration: 'PT2H16M',
        },
        top: {
          titleText: { text: 'Test Movie' },
          originalTitleText: { text: 'Test Movie' },
          titleType: { text: 'Movie' },
          releaseYear: { year: 1999 },
          releaseDate: { day: 31, month: 3, year: 1999, country: { text: 'United States' } },
          runtime: { displayableProperty: { value: { plainText: '2h 16m' } } },
          ratingsSummary: { aggregateRating: 8.7, voteCount: 123456 },
          meterRanking: { currentRank: 10 },
          plot: { plotText: { plainText: 'A full plot summary.' } },
          genres: { genres: [{ text: 'Action' }, { text: 'Sci-Fi' }] },
          primaryImage: { url: 'https://example.com/poster.jpg' },
          spokenLanguages: { spokenLanguages: [{ text: 'English' }] },
          directors: [
            {
              credits: [{ name: { nameText: { text: 'Director One' } } }],
            },
          ],
          cast: {
            edges: [
              { node: { name: { nameText: { text: 'Actor One' } } } },
              { node: { name: { nameText: { text: 'Actor Two' } } } },
            ],
          },
          worldwideGross: { total: { amount: 1000000, currency: 'USD' } },
          certificate: { rating: 'PG-13' },
        },
      }),
  })
}) as MockedFetch

type MockedFetch = typeof fetch & ReturnType<typeof vi.fn>

describe('App', () => {
  it('renders the movie search experience', async () => {
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mount(App)
    await new Promise((resolve) => setTimeout(resolve, 0))
    await wrapper.vm.$nextTick()
    await new Promise((resolve) => setTimeout(resolve, 0))
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Search Movies')
    expect(wrapper.text()).toContain('Search the IMDb proxy catalog')
    expect(wrapper.text()).toContain('Test Movie')
    expect(wrapper.text()).toContain('A test movie description.')
    expect(wrapper.text()).toContain('Director One')

    vi.unstubAllGlobals()
  })
})
