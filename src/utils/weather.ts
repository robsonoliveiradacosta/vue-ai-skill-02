import type { AppLocale, GeocodingResult } from '../types/weather'

const weatherCodeLabels: Record<AppLocale, Map<number, string>> = {
  'en-US': new Map<number, string>([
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
  ]),
  'pt-BR': new Map<number, string>([
    [0, 'Céu limpo'],
    [1, 'Predominantemente limpo'],
    [2, 'Parcialmente nublado'],
    [3, 'Encoberto'],
    [45, 'Neblina'],
    [48, 'Neblina com geada'],
    [51, 'Garoa fraca'],
    [53, 'Garoa'],
    [55, 'Garoa intensa'],
    [56, 'Garoa congelante fraca'],
    [57, 'Garoa congelante intensa'],
    [61, 'Chuva fraca'],
    [63, 'Chuva'],
    [65, 'Chuva forte'],
    [66, 'Chuva congelante fraca'],
    [67, 'Chuva congelante forte'],
    [71, 'Neve fraca'],
    [73, 'Neve'],
    [75, 'Neve forte'],
    [77, 'Grãos de neve'],
    [80, 'Pancadas de chuva'],
    [81, 'Pancadas fortes de chuva'],
    [82, 'Pancadas violentas de chuva'],
    [85, 'Pancadas de neve'],
    [86, 'Pancadas fortes de neve'],
    [95, 'Trovoada'],
    [96, 'Trovoada com granizo fraco'],
    [99, 'Trovoada com granizo forte'],
  ]),
}

export function getWeatherLabel(code: number, locale: AppLocale = 'en-US') {
  return weatherCodeLabels[locale].get(code) ?? (locale === 'pt-BR' ? 'Condição não especificada' : 'Unspecified conditions')
}

export function formatTemperature(value: number, locale: AppLocale = 'en-US') {
  const unit = locale === 'en-US' ? '°F' : '°C'
  return `${Math.round(value)}${unit}`
}

export function formatWindSpeed(value: number, locale: AppLocale = 'en-US') {
  const unit = locale === 'en-US' ? 'mph' : 'km/h'
  return `${Math.round(value)} ${unit}`
}

export function formatShortDate(
  value: string,
  locale: AppLocale = 'en-US',
  options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
  },
) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(`${value}T12:00:00`))
}

export function formatUpdatedTime(value: string, locale: AppLocale = 'en-US') {
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value))
}

export function toDisplayLocationName(location: Pick<GeocodingResult, 'admin1' | 'country' | 'name'>) {
  return [location.admin1, location.country].filter(Boolean).join(', ') || location.name
}
