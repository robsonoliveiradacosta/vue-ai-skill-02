<script setup lang="ts">
import type { AppLocale, CurrentWeather, LocationOption } from '../../types/weather'
import { formatTemperature, formatWindSpeed } from '../../utils/weather'

defineProps<{
  locale: AppLocale
  currentConditionsLabel: string
  updatedAtLabel: string
  feelsLikeLabel: string
  humidityLabel: string
  windLabel: string
  conditionCodeLabel: string
  location: LocationOption
  weather: CurrentWeather
}>()
</script>

<template>
  <article class="current-card" data-testid="current-weather-card">
    <div class="current-card-header">
      <div>
        <p class="kicker">{{ currentConditionsLabel }}</p>
        <h2 class="location-name">{{ location.name }}</h2>
        <p class="location-meta">{{ location.regionLabel }}</p>
      </div>
      <p class="updated-at">{{ updatedAtLabel }} {{ weather.updatedLabel }}</p>
    </div>

    <div class="hero-reading">
      <p class="temperature">{{ formatTemperature(weather.temperature, locale) }}</p>
      <div class="summary">
        <p class="condition">{{ weather.condition }}</p>
        <p class="feels-like">
          {{ feelsLikeLabel }} {{ formatTemperature(weather.apparentTemperature, locale) }}
        </p>
      </div>
    </div>

    <dl class="metrics">
      <div class="metric">
        <dt class="metric-label">{{ humidityLabel }}</dt>
        <dd class="metric-value">{{ weather.humidity }}%</dd>
      </div>
      <div class="metric">
        <dt class="metric-label">{{ windLabel }}</dt>
        <dd class="metric-value">{{ formatWindSpeed(weather.windSpeed, locale) }}</dd>
      </div>
      <div class="metric">
        <dt class="metric-label">{{ conditionCodeLabel }}</dt>
        <dd class="metric-value">{{ weather.weatherCode }}</dd>
      </div>
    </dl>
  </article>
</template>

<style scoped>
.current-card {
  display: grid;
  gap: 1.4rem;
  min-height: 20rem;
  padding: 1.6rem;
  border: 1px solid var(--border-strong);
  border-radius: 28px;
  background:
    radial-gradient(circle at top left, rgba(255, 211, 119, 0.26), transparent 28%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(240, 248, 253, 0.92));
  box-shadow: var(--shadow-soft);
}

.current-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.kicker,
.location-name,
.location-meta,
.updated-at,
.temperature,
.condition,
.feels-like,
.metric-label,
.metric-value {
  margin: 0;
}

.kicker {
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.location-name {
  color: var(--text-strong);
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  line-height: 1;
}

.location-meta,
.updated-at,
.feels-like,
.metric-label {
  color: var(--muted);
}

.updated-at {
  font-weight: 600;
}

.hero-reading {
  display: grid;
  gap: 0.8rem;
}

.temperature {
  color: var(--text-strong);
  font-size: clamp(3.4rem, 8vw, 5.8rem);
  font-weight: 700;
  line-height: 0.9;
}

.summary {
  display: grid;
  gap: 0.35rem;
}

.condition {
  color: var(--text-strong);
  font-size: 1.3rem;
  font-weight: 700;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
  gap: 0.8rem;
}

.metric {
  display: grid;
  gap: 0.25rem;
  padding: 0.95rem 1rem;
  border-radius: 20px;
  background: rgba(245, 250, 253, 0.92);
}

.metric-label {
  font-size: 0.9rem;
}

.metric-value {
  color: var(--text-strong);
  font-size: 1.2rem;
  font-weight: 700;
}

@media (min-width: 720px) {
  .current-card-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: start;
  }
}
</style>
