import { describe, expect, it } from 'vitest'

import { formatTemperature, getWeatherLabel, toDisplayLocationName } from '../utils/weather'

describe('weather utils', () => {
  it('maps Open-Meteo weather codes to readable labels', () => {
    expect(getWeatherLabel(95)).toBe('Thunderstorm')
    expect(getWeatherLabel(999)).toBe('Unspecified conditions')
  })

  it('formats temperature values for display', () => {
    expect(formatTemperature(31.2)).toBe('31°C')
  })

  it('builds a compact location label', () => {
    expect(
      toDisplayLocationName({
        name: 'Cuiaba',
        admin1: 'Mato Grosso',
        country: 'Brazil',
      }),
    ).toBe('Mato Grosso, Brazil')
  })
})
