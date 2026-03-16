<script setup lang="ts">
import type { AppLocale, ForecastDay } from '../../types/weather'
import { formatTemperature } from '../../utils/weather'

defineProps<{
  locale: AppLocale
  kickerLabel: string
  titleLabel: string
  forecast: ForecastDay[]
}>()
</script>

<template>
  <section class="forecast-card">
    <div class="forecast-header">
      <p class="kicker">{{ kickerLabel }}</p>
      <h2 class="heading">{{ titleLabel }}</h2>
    </div>

    <div class="forecast-grid" data-testid="forecast-list">
      <article v-for="day in forecast" :key="day.date" class="forecast-day">
        <p class="day-label">{{ day.label }}</p>
        <p class="condition">{{ day.condition }}</p>
        <p class="date-label">{{ day.dateLabel }}</p>
        <div class="range">
          <span class="high">{{ formatTemperature(day.temperatureMax, locale) }}</span>
          <span class="low">{{ formatTemperature(day.temperatureMin, locale) }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.forecast-card {
  display: grid;
  gap: 1.1rem;
  padding: 1.4rem;
  border: 1px solid var(--border-strong);
  border-radius: 28px;
  background: var(--surface-strong);
  box-shadow: var(--shadow-soft);
}

.forecast-header {
  display: grid;
  gap: 0.35rem;
}

.kicker,
.heading,
.day-label,
.condition,
.date-label,
.high,
.low {
  margin: 0;
}

.kicker {
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.heading {
  color: var(--text-strong);
  font-size: 1.45rem;
}

.forecast-grid {
  display: grid;
  gap: 0.8rem;
}

.forecast-day {
  display: grid;
  gap: 0.4rem;
  padding: 1rem;
  border-radius: 22px;
  background: rgba(241, 248, 252, 0.88);
}

.day-label,
.condition,
.high {
  color: var(--text-strong);
}

.day-label {
  font-size: 1.05rem;
  font-weight: 700;
}

.condition {
  font-size: 0.98rem;
}

.date-label,
.low {
  color: var(--muted);
}

.range {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
}

.high,
.low {
  font-weight: 700;
}

@media (min-width: 700px) {
  .forecast-grid {
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
  }
}
</style>
