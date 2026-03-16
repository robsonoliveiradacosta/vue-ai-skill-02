import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import App from '../App.vue'

const geocodingResponse = {
  results: [
    {
      name: 'Cuiaba',
      latitude: -15.6014,
      longitude: -56.0979,
      country: 'Brazil',
      country_code: 'BR',
      admin1: 'Mato Grosso',
      timezone: 'America/Cuiaba',
    },
  ],
}

const forecastResponse = {
  current: {
    time: '2026-03-16T10:00',
    temperature_2m: 31.2,
    apparent_temperature: 34.4,
    relative_humidity_2m: 62,
    weather_code: 3,
    wind_speed_10m: 18.5,
  },
  daily: {
    time: ['2026-03-16', '2026-03-17', '2026-03-18', '2026-03-19', '2026-03-20'],
    weather_code: [3, 2, 61, 95, 1],
    temperature_2m_max: [32.4, 33.1, 29.8, 28.5, 31.3],
    temperature_2m_min: [24.1, 23.8, 22.9, 22.1, 23.4],
  },
}

function createStorageMock() {
  const store = new Map<string, string>()

  return {
    getItem(key: string) {
      return store.get(key) ?? null
    },
    setItem(key: string, value: string) {
      store.set(key, value)
    },
    removeItem(key: string) {
      store.delete(key)
    },
    clear() {
      store.clear()
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null
    },
    get length() {
      return store.size
    },
  } satisfies Storage
}

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    Object.defineProperty(window, 'localStorage', {
      value: createStorageMock(),
      configurable: true,
    })
  })

  it('shows the empty state before any location is selected', () => {
    const wrapper = mount(App)

    expect(wrapper.get('[data-testid="weather-empty"]').text()).toContain('Search for a place')
  })

  it('switches the app copy to pt-BR', async () => {
    const wrapper = mount(App)

    await wrapper.get('[data-testid="locale-toggle-pt-br"]').trigger('click')

    expect(wrapper.text()).toContain('Encontre uma cidade ou região')
    expect(wrapper.text()).toContain('Previsão de cinco dias')
  })

  it('searches, lets the user choose a result, and renders weather data', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify(geocodingResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify(forecastResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )

    const wrapper = mount(App)

    await wrapper.get('[data-testid="location-search-input"]').setValue('Cuiaba')
    await wrapper.get('[data-testid="location-search-form"]').trigger('submit')
    await flushPromises()

    expect(wrapper.get('[data-testid="location-result"]').text()).toContain('Cuiaba')

    await wrapper.get('[data-testid="location-result"]').trigger('click')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(wrapper.get('[data-testid="current-weather-card"]').text()).toContain('Cuiaba')
    expect(wrapper.get('[data-testid="current-weather-card"]').text()).toContain('Overcast')
    expect(wrapper.get('[data-testid="current-weather-card"]').text()).toContain('31°F')
    expect(wrapper.get('[data-testid="forecast-list"]').text()).toContain('Today')
  })

  it('shows a loading state while weather data is still pending', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify(geocodingResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )

    let resolveWeather!: (value: Response) => void
    const weatherPromise = new Promise<Response>((resolve) => {
      resolveWeather = resolve
    })

    fetchMock.mockReturnValueOnce(weatherPromise)

    const wrapper = mount(App)

    await wrapper.get('[data-testid="location-search-input"]').setValue('Cuiaba')
    await wrapper.get('[data-testid="location-search-form"]').trigger('submit')
    await flushPromises()
    await wrapper.get('[data-testid="location-result"]').trigger('click')

    expect(wrapper.get('[data-testid="weather-loading"]').text()).toContain('Pulling the latest conditions')

    resolveWeather(
      new Response(JSON.stringify(forecastResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    await flushPromises()

    expect(wrapper.find('[data-testid="current-weather-card"]').exists()).toBe(true)
  })

  it('shows an error and offers retry when the weather request fails', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify(geocodingResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(new Response(null, { status: 500 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify(forecastResponse), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )

    const wrapper = mount(App)

    await wrapper.get('[data-testid="location-search-input"]').setValue('Cuiaba')
    await wrapper.get('[data-testid="location-search-form"]').trigger('submit')
    await flushPromises()
    await wrapper.get('[data-testid="location-result"]').trigger('click')
    await flushPromises()

    expect(wrapper.get('[data-testid="weather-error"]').text()).toContain(
      'Weather data could not be loaded',
    )

    await wrapper.get('button.retry-button').trigger('click')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(wrapper.get('[data-testid="current-weather-card"]').text()).toContain('Cuiaba')
  })
})
