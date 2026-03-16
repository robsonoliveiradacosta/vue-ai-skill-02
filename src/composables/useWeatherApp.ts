import { computed, ref, shallowRef, watch, type Ref } from 'vue'

import type {
  AppLocale,
  CurrentWeather,
  ForecastDay,
  ForecastResponse,
  GeocodingResult,
  GeocodingResponse,
  LocationOption,
} from '../types/weather'
import { formatShortDate, formatUpdatedTime, getWeatherLabel, toDisplayLocationName } from '../utils/weather'
import { getLocaleMessages } from '../utils/locale'

const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'
const STORAGE_KEY = 'weather-app:selected-location'

interface UseWeatherAppOptions {
  fetcher?: typeof fetch
  storage?: Storage | null
  locale?: Ref<AppLocale>
}

function createLocationId(location: {
  latitude: number
  longitude: number
  name: string
  country_code?: string
}) {
  return [
    location.name,
    location.country_code ?? 'xx',
    location.latitude.toFixed(3),
    location.longitude.toFixed(3),
  ].join(':')
}

function normalizeLocation(result: GeocodingResult): LocationOption {
  return {
    id: createLocationId(result),
    name: result.name,
    countryCode: result.country_code ?? '',
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone ?? 'auto',
    admin1: result.admin1 ?? null,
    country: result.country ?? null,
    regionLabel: toDisplayLocationName(result),
  }
}

function normalizeForecast(data: ForecastResponse, locale: AppLocale): {
  currentWeather: CurrentWeather
  forecast: ForecastDay[]
} {
  const currentWeather: CurrentWeather = {
    temperature: data.current.temperature_2m,
    apparentTemperature: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
    condition: getWeatherLabel(data.current.weather_code, locale),
    updatedLabel: formatUpdatedTime(data.current.time, locale),
  }

  const forecast = data.daily.time.map((date, index) => {
    const weatherCode = data.daily.weather_code[index] ?? 0

    return {
      date,
      dateLabel: formatShortDate(date, locale),
      label: index === 0 ? getLocaleMessages(locale).today : formatShortDate(date, locale, { weekday: 'short' }),
      weatherCode,
      condition: getWeatherLabel(weatherCode, locale),
      temperatureMax: data.daily.temperature_2m_max[index] ?? 0,
      temperatureMin: data.daily.temperature_2m_min[index] ?? 0,
    }
  })

  return { currentWeather, forecast }
}

function readStoredLocation(storage: Storage | null): LocationOption | null {
  if (!storage) {
    return null
  }

  try {
    const rawLocation = storage.getItem(STORAGE_KEY)

    if (!rawLocation) {
      return null
    }

    return JSON.parse(rawLocation) as LocationOption
  } catch {
    return null
  }
}

function persistLocation(storage: Storage | null, location: LocationOption | null) {
  if (!storage) {
    return
  }

  try {
    if (!location) {
      storage.removeItem(STORAGE_KEY)
      return
    }

    storage.setItem(STORAGE_KEY, JSON.stringify(location))
  } catch {
    return
  }
}

export function useWeatherApp(options: UseWeatherAppOptions = {}) {
  const fetcher = options.fetcher ?? fetch
  const storage = options.storage ?? globalThis.localStorage ?? null
  const locale = options.locale ?? shallowRef<AppLocale>('en-US')

  const query = shallowRef('')
  const searchResults = ref<LocationOption[]>([])
  const selectedLocation = ref<LocationOption | null>(readStoredLocation(storage))
  const currentWeather = ref<CurrentWeather | null>(null)
  const forecast = ref<ForecastDay[]>([])
  const isSearching = shallowRef(false)
  const isLoadingWeather = shallowRef(false)
  const searchError = shallowRef<string | null>(null)
  const weatherError = shallowRef<string | null>(null)

  let lastSearchQuery = ''
  let lastLoadedLocationId = ''
  let activeSearchRequest = 0
  let activeWeatherRequest = 0

  const hasWeather = computed(() => currentWeather.value !== null && forecast.value.length > 0)

  async function searchLocations() {
    const normalizedQuery = query.value.trim()
    const copy = getLocaleMessages(locale.value)

    searchError.value = null

    if (normalizedQuery.length < 2) {
      searchResults.value = []
      searchError.value = copy.searchMinError
      return
    }

    if (normalizedQuery === lastSearchQuery && searchResults.value.length > 0) {
      return
    }

    activeSearchRequest += 1
    const requestId = activeSearchRequest
    isSearching.value = true

    try {
      const response = await fetcher(
        `${GEOCODING_ENDPOINT}?name=${encodeURIComponent(normalizedQuery)}&count=6&language=${locale.value === 'pt-BR' ? 'pt' : 'en'}&format=json`,
      )

      if (!response.ok) {
        throw new Error('Location search failed.')
      }

      const data = (await response.json()) as GeocodingResponse

      if (requestId !== activeSearchRequest) {
        return
      }

      searchResults.value = (data.results ?? []).map(normalizeLocation)
      lastSearchQuery = normalizedQuery

      if (searchResults.value.length === 0) {
        searchError.value = copy.searchNoResultsError
      }
    } catch {
      if (requestId !== activeSearchRequest) {
        return
      }

      searchResults.value = []
      searchError.value = copy.searchRequestError
    } finally {
      if (requestId === activeSearchRequest) {
        isSearching.value = false
      }
    }
  }

  async function fetchWeatherForLocation(location: LocationOption, force = false) {
    if (!force && location.id === lastLoadedLocationId && hasWeather.value) {
      return
    }

    activeWeatherRequest += 1
    const requestId = activeWeatherRequest
    isLoadingWeather.value = true
    weatherError.value = null

    try {
      const params = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        timezone: 'auto',
        temperature_unit: locale.value === 'en-US' ? 'fahrenheit' : 'celsius',
        wind_speed_unit: locale.value === 'en-US' ? 'mph' : 'kmh',
        current: [
          'temperature_2m',
          'apparent_temperature',
          'relative_humidity_2m',
          'weather_code',
          'wind_speed_10m',
        ].join(','),
        daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'].join(','),
        forecast_days: '5',
      })

      const response = await fetcher(`${FORECAST_ENDPOINT}?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Weather request failed.')
      }

      const data = (await response.json()) as ForecastResponse

      if (requestId !== activeWeatherRequest) {
        return
      }

      const normalizedWeather = normalizeForecast(data, locale.value)
      currentWeather.value = normalizedWeather.currentWeather
      forecast.value = normalizedWeather.forecast
      lastLoadedLocationId = location.id
    } catch {
      if (requestId !== activeWeatherRequest) {
        return
      }

      currentWeather.value = null
      forecast.value = []
      weatherError.value = getLocaleMessages(locale.value).weatherRequestError
    } finally {
      if (requestId === activeWeatherRequest) {
        isLoadingWeather.value = false
      }
    }
  }

  async function selectLocation(location: LocationOption) {
    query.value = location.name
    selectedLocation.value = location
    searchResults.value = []
    searchError.value = null
    persistLocation(storage, location)

    await fetchWeatherForLocation(location)
  }

  async function retryWeather() {
    if (!selectedLocation.value) {
      return
    }

    await fetchWeatherForLocation(selectedLocation.value, true)
  }

  if (selectedLocation.value) {
    query.value = selectedLocation.value.name
    void fetchWeatherForLocation(selectedLocation.value, true)
  }

  watch(locale, () => {
    searchError.value = null
    weatherError.value = null

    if (selectedLocation.value) {
      void fetchWeatherForLocation(selectedLocation.value, true)
    }
  })

  return {
    query,
    searchResults,
    selectedLocation,
    currentWeather,
    forecast,
    isSearching,
    isLoadingWeather,
    searchError,
    weatherError,
    searchLocations,
    selectLocation,
    retryWeather,
  }
}
