<script setup lang="ts">
import type { AppLocale, LocationOption } from '../../types/weather'

const model = defineModel<string>({ default: '' })

defineProps<{
  locale: AppLocale
  localeLabel: string
  localeUsLabel: string
  localePtBrLabel: string
  titleKicker: string
  title: string
  description: string
  searchLabel: string
  placeholder: string
  searchButtonLabel: string
  searchingButtonLabel: string
  searchHint: string
  searchResultsLabel: string
  results: LocationOption[]
  isSearching: boolean
  searchError: string | null
  selectedLocationId: string | null
}>()

const emit = defineEmits<{
  submit: []
  selectLocation: [location: LocationOption]
  updateLocale: [locale: AppLocale]
}>()
</script>

<template>
  <section class="search-panel">
    <div class="locale-row">
      <p class="locale-label">{{ localeLabel }}</p>
      <div class="locale-toggle" role="group" :aria-label="localeLabel">
        <button
          class="locale-button"
          :class="{ 'locale-button-active': locale === 'en-US' }"
          type="button"
          data-testid="locale-toggle-us"
          @click="emit('updateLocale', 'en-US')"
        >
          {{ localeUsLabel }}
        </button>
        <button
          class="locale-button"
          :class="{ 'locale-button-active': locale === 'pt-BR' }"
          type="button"
          data-testid="locale-toggle-pt-br"
          @click="emit('updateLocale', 'pt-BR')"
        >
          {{ localePtBrLabel }}
        </button>
      </div>
    </div>

    <div class="search-copy">
      <p class="kicker">{{ titleKicker }}</p>
      <h2 class="heading">{{ title }}</h2>
      <p class="body-copy">{{ description }}</p>
    </div>

    <form class="search-form" data-testid="location-search-form" @submit.prevent="emit('submit')">
      <label class="label" for="location-search">{{ searchLabel }}</label>
      <div class="input-row">
        <input
          id="location-search"
          v-model.trim="model"
          class="input"
          type="search"
          autocomplete="off"
          :placeholder="placeholder"
          data-testid="location-search-input"
        />
        <button
          class="submit-button"
          type="submit"
          :disabled="isSearching || model.trim().length < 2"
          data-testid="location-search-submit"
        >
          {{ isSearching ? searchingButtonLabel : searchButtonLabel }}
        </button>
      </div>
    </form>

    <p v-if="searchError" class="error-text">{{ searchError }}</p>

    <div v-if="results.length" class="results" :aria-label="searchResultsLabel">
      <button
        v-for="result in results"
        :key="result.id"
        class="result-button"
        :class="{ 'result-button-selected': result.id === selectedLocationId }"
        type="button"
        data-testid="location-result"
        @click="emit('selectLocation', result)"
      >
        <span class="result-name">{{ result.name }}</span>
        <span class="result-meta">{{ result.regionLabel }}</span>
      </button>
    </div>

    <p v-else class="hint">{{ searchHint }}</p>
  </section>
</template>

<style scoped>
.search-panel {
  display: grid;
  gap: 1.2rem;
  padding: 1.4rem;
  border: 1px solid var(--border-strong);
  border-radius: 28px;
  background: var(--surface);
  box-shadow: var(--shadow-soft);
}

.locale-row {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  align-items: center;
}

.locale-label {
  margin: 0;
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.locale-toggle {
  display: inline-grid;
  grid-template-columns: repeat(2, auto);
  gap: 0.35rem;
  padding: 0.25rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.82);
}

.locale-button {
  padding: 0.55rem 0.85rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-weight: 700;
  cursor: pointer;
}

.locale-button-active {
  background: linear-gradient(135deg, #194873, #2f7098);
  color: #f8fbff;
}

.search-copy {
  display: grid;
  gap: 0.45rem;
}

.kicker,
.heading,
.body-copy,
.label,
.locale-label,
.error-text,
.hint {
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
  font-size: 1.6rem;
  line-height: 1.1;
}

.body-copy,
.hint {
  color: var(--muted);
  line-height: 1.6;
}

.search-form {
  display: grid;
  gap: 0.6rem;
}

.label {
  color: var(--text-strong);
  font-weight: 600;
}

.input-row {
  display: grid;
  gap: 0.65rem;
}

.input {
  width: 100%;
  padding: 0.95rem 1rem;
  border: 1px solid rgba(47, 76, 101, 0.18);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.88);
  color: var(--text-strong);
}

.submit-button {
  padding: 0.95rem 1rem;
  border: 0;
  border-radius: 18px;
  background: linear-gradient(135deg, #194873, #2f7098);
  color: #f8fbff;
  font-weight: 700;
  cursor: pointer;
}

.submit-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  transform: none;
}

.error-text {
  color: #8f3724;
  font-weight: 600;
}

.results {
  display: grid;
  gap: 0.7rem;
}

.result-button {
  display: grid;
  gap: 0.2rem;
  width: 100%;
  padding: 0.95rem 1rem;
  border: 1px solid transparent;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.7);
  color: var(--text-strong);
  text-align: left;
  cursor: pointer;
}

.result-button-selected {
  border-color: rgba(25, 72, 115, 0.28);
  background: rgba(223, 238, 248, 0.95);
}

.result-name {
  font-weight: 700;
}

.result-meta {
  color: var(--muted);
  font-size: 0.95rem;
}

@media (min-width: 680px) and (max-width: 919px) {
  .input-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .submit-button {
    min-width: 8rem;
  }
}

@media (min-width: 920px) {
  .search-panel {
    position: sticky;
    top: 2rem;
  }

  .input-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .submit-button {
    min-width: 8rem;
  }
}
</style>
