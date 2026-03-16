<script setup lang="ts">
import { computed } from 'vue'

import WeatherCurrentCard from './components/weather/WeatherCurrentCard.vue'
import WeatherForecastList from './components/weather/WeatherForecastList.vue'
import WeatherSearchPanel from './components/weather/WeatherSearchPanel.vue'
import { useWeatherApp } from './composables/useWeatherApp'

const weather = useWeatherApp()

const queryModel = computed({
  get: () => weather.query.value,
  set: (value: string) => {
    weather.query.value = value
  },
})

const headline = computed(() => {
  if (weather.selectedLocation.value && weather.currentWeather.value) {
    return `${weather.selectedLocation.value.name} is ${weather.currentWeather.value.condition.toLowerCase()} right now.`
  }

  return 'Search any city and get the current outlook plus a concise five-day forecast.'
})

const forecastReady = computed(() => weather.forecast.value.length > 0)
</script>

<template>
  <div class="app-shell">
    <header class="hero">
      <p class="eyebrow">Open-Meteo live outlook</p>
      <h1 class="title">Weather, stripped to what matters.</h1>
      <p class="subtitle">{{ headline }}</p>
    </header>

    <main class="dashboard">
      <div class="dashboard-grid">
        <WeatherSearchPanel
          v-model="queryModel"
          :results="weather.searchResults.value"
          :is-searching="weather.isSearching.value"
          :search-error="weather.searchError.value"
          :selected-location-id="weather.selectedLocation.value?.id ?? null"
          @submit="weather.searchLocations"
          @select-location="weather.selectLocation"
        />

        <section class="stage" aria-live="polite">
          <p
            v-if="weather.weatherError.value && weather.currentWeather.value"
            class="inline-error"
          >
            {{ weather.weatherError.value }}
          </p>

          <div
            v-if="weather.isLoadingWeather.value"
            class="status-card"
            data-testid="weather-loading"
          >
            <p class="status-kicker">Refreshing forecast</p>
            <h2 class="status-title">Pulling the latest conditions for your selected location.</h2>
          </div>

          <div
            v-else-if="weather.weatherError.value && !weather.currentWeather.value"
            class="status-card status-card-error"
            data-testid="weather-error"
          >
            <p class="status-kicker">Weather unavailable</p>
            <h2 class="status-title">{{ weather.weatherError.value }}</h2>
            <button class="retry-button" type="button" @click="weather.retryWeather">
              Try again
            </button>
          </div>

          <WeatherCurrentCard
            v-else-if="weather.selectedLocation.value && weather.currentWeather.value"
            :location="weather.selectedLocation.value"
            :weather="weather.currentWeather.value"
          />

          <div v-else class="status-card" data-testid="weather-empty">
            <p class="status-kicker">No location selected</p>
            <h2 class="status-title">Search for a place to load current conditions and forecast.</h2>
          </div>
        </section>
      </div>

      <section class="forecast-section">
        <WeatherForecastList v-if="forecastReady" :forecast="weather.forecast.value" />
        <div v-else class="forecast-placeholder">
          <p class="forecast-placeholder-title">Five-day outlook</p>
          <p class="forecast-placeholder-copy">
            Pick a location to reveal a compact day-by-day forecast.
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-height: 100vh;
  padding: 1.5rem;
}

.hero {
  display: grid;
  gap: 0.85rem;
  padding: 1.5rem;
  border: 1px solid var(--border-strong);
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(255, 196, 83, 0.3), transparent 32%),
    linear-gradient(135deg, rgba(10, 31, 68, 0.88), rgba(12, 51, 88, 0.76));
  box-shadow: var(--shadow-soft);
}

.eyebrow {
  margin: 0;
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.title {
  margin: 0;
  max-width: 12ch;
  color: #f8fbff;
  font-size: clamp(2.4rem, 5vw, 4.8rem);
  line-height: 0.96;
}

.subtitle {
  margin: 0;
  max-width: 42rem;
  color: rgba(248, 251, 255, 0.8);
  font-size: 1.02rem;
  line-height: 1.7;
}

.dashboard {
  display: grid;
  gap: 1.5rem;
}

.dashboard-grid {
  display: grid;
  gap: 1.5rem;
}

.stage {
  display: grid;
  align-content: start;
  gap: 0.9rem;
}

.inline-error {
  margin: 0;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(178, 76, 56, 0.3);
  border-radius: 18px;
  background: rgba(255, 238, 231, 0.86);
  color: #852d22;
  font-weight: 600;
}

.status-card {
  display: grid;
  gap: 0.85rem;
  min-height: 20rem;
  padding: 1.6rem;
  border: 1px solid var(--border-strong);
  border-radius: 28px;
  background: rgba(255, 252, 246, 0.85);
  box-shadow: var(--shadow-soft);
  align-content: center;
}

.status-card-error {
  background: rgba(255, 241, 237, 0.92);
}

.status-kicker {
  margin: 0;
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.status-title {
  margin: 0;
  max-width: 20ch;
  color: var(--text-strong);
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.05;
}

.retry-button {
  justify-self: start;
  padding: 0.8rem 1rem;
  border: 0;
  border-radius: 999px;
  background: #8f3724;
  color: #fff7f2;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.forecast-section {
  display: grid;
}

.forecast-placeholder {
  padding: 1.4rem;
  border: 1px dashed var(--border);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.5);
}

.forecast-placeholder-title,
.forecast-placeholder-copy {
  margin: 0;
}

.forecast-placeholder-title {
  color: var(--text-strong);
  font-size: 1rem;
  font-weight: 700;
}

.forecast-placeholder-copy {
  margin-top: 0.35rem;
  color: var(--muted);
  line-height: 1.6;
}

@media (min-width: 920px) {
  .app-shell {
    padding: 2rem;
  }

  .dashboard-grid {
    grid-template-columns: minmax(18rem, 24rem) minmax(0, 1fr);
    align-items: start;
  }
}
</style>
