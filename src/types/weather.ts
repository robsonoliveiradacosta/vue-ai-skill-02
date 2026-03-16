export type AppLocale = 'en-US' | 'pt-BR'

export interface GeocodingResult {
  name: string
  latitude: number
  longitude: number
  country?: string
  country_code?: string
  admin1?: string
  timezone?: string
}

export interface GeocodingResponse {
  results?: GeocodingResult[]
}

export interface ForecastResponse {
  current: {
    time: string
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    weather_code: number
    wind_speed_10m: number
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
}

export interface LocationOption {
  id: string
  name: string
  countryCode: string
  latitude: number
  longitude: number
  timezone: string
  admin1: string | null
  country: string | null
  regionLabel: string
}

export interface CurrentWeather {
  temperature: number
  apparentTemperature: number
  humidity: number
  windSpeed: number
  weatherCode: number
  condition: string
  updatedLabel: string
}

export interface ForecastDay {
  date: string
  dateLabel: string
  label: string
  weatherCode: number
  condition: string
  temperatureMax: number
  temperatureMin: number
}
