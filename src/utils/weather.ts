import type { GeocodingResult } from '../types/weather'

const weatherCodeLabels = new Map<number, string>([
  [0, 'Clear sky'],
  [1, 'Mostly clear'],
  [2, 'Partly cloudy'],
  [3, 'Overcast'],
  [45, 'Fog'],
  [48, 'Depositing rime fog'],
  [51, 'Light drizzle'],
  [53, 'Drizzle'],
  [55, 'Dense drizzle'],
  [56, 'Light freezing drizzle'],
  [57, 'Dense freezing drizzle'],
  [61, 'Light rain'],
  [63, 'Rain'],
  [65, 'Heavy rain'],
  [66, 'Light freezing rain'],
  [67, 'Heavy freezing rain'],
  [71, 'Light snow'],
  [73, 'Snow'],
  [75, 'Heavy snow'],
  [77, 'Snow grains'],
  [80, 'Rain showers'],
  [81, 'Heavy rain showers'],
  [82, 'Violent rain showers'],
  [85, 'Snow showers'],
  [86, 'Heavy snow showers'],
  [95, 'Thunderstorm'],
  [96, 'Thunderstorm with light hail'],
  [99, 'Thunderstorm with heavy hail'],
])

export function getWeatherLabel(code: number) {
  return weatherCodeLabels.get(code) ?? 'Unspecified conditions'
}

export function formatTemperature(value: number) {
  return `${Math.round(value)}°C`
}

export function formatWindSpeed(value: number) {
  return `${Math.round(value)} km/h`
}

export function formatShortDate(
  value: string,
  options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
  },
) {
  return new Intl.DateTimeFormat('en-US', options).format(new Date(`${value}T12:00:00`))
}

export function formatUpdatedTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export function toDisplayLocationName(location: Pick<GeocodingResult, 'admin1' | 'country' | 'name'>) {
  return [location.admin1, location.country].filter(Boolean).join(', ') || location.name
}
