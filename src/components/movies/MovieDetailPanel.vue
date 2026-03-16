<script setup lang="ts">
import type { MovieDetail } from '../../types/movie'

defineProps<{
  detail: MovieDetail | null
  isLoading: boolean
  errorMessage: string
}>()
</script>

<template>
  <aside class="detail-panel">
    <div v-if="isLoading" class="detail-panel__state">Loading movie detail...</div>

    <div v-else-if="errorMessage" class="detail-panel__state detail-panel__state--error">
      {{ errorMessage }}
    </div>

    <div v-else-if="detail" class="detail-panel__content">
      <div class="detail-panel__hero">
        <img
          v-if="detail.image"
          :src="detail.image"
          :alt="`${detail.title} poster`"
          class="detail-panel__poster"
        />
        <div class="detail-panel__copy">
          <p class="detail-panel__eyebrow">{{ detail.type }}{{ detail.year ? ` • ${detail.year}` : '' }}</p>
          <h2 class="detail-panel__title">{{ detail.title }}</h2>
          <p class="detail-panel__description">{{ detail.description || detail.plot }}</p>
          <div class="detail-panel__actions">
            <a class="detail-panel__link" :href="detail.imdbUrl" target="_blank" rel="noreferrer">
              Open IMDb
            </a>
            <a
              v-if="detail.trailerUrl"
              class="detail-panel__link detail-panel__link--secondary"
              :href="detail.trailerUrl"
              target="_blank"
              rel="noreferrer"
            >
              Watch trailer
            </a>
          </div>
        </div>
      </div>

      <div class="detail-grid">
        <article class="detail-card">
          <span class="detail-card__label">Rating</span>
          <strong class="detail-card__value">
            {{ detail.rating !== null ? detail.rating.toFixed(1) : 'N/A' }}
          </strong>
          <span class="detail-card__hint">
            {{ detail.voteCount !== null ? `${detail.voteCount.toLocaleString()} votes` : 'No vote count' }}
          </span>
        </article>
        <article class="detail-card">
          <span class="detail-card__label">Runtime</span>
          <strong class="detail-card__value">{{ detail.runtime || 'N/A' }}</strong>
          <span class="detail-card__hint">{{ detail.contentRating || 'Unrated' }}</span>
        </article>
        <article class="detail-card">
          <span class="detail-card__label">Worldwide gross</span>
          <strong class="detail-card__value">{{ detail.worldwideGross || 'N/A' }}</strong>
          <span class="detail-card__hint">{{ detail.releaseDate || 'Release date unavailable' }}</span>
        </article>
      </div>

      <div class="detail-meta">
        <div class="detail-meta__block">
          <span class="detail-meta__label">Genres</span>
          <p class="detail-meta__text">{{ detail.genres.join(', ') || 'No genres listed' }}</p>
        </div>
        <div class="detail-meta__block">
          <span class="detail-meta__label">Directors</span>
          <p class="detail-meta__text">{{ detail.directors.join(', ') || 'No director listed' }}</p>
        </div>
        <div class="detail-meta__block">
          <span class="detail-meta__label">Cast</span>
          <p class="detail-meta__text">{{ detail.actors.join(', ') || 'No cast listed' }}</p>
        </div>
        <div class="detail-meta__block">
          <span class="detail-meta__label">Languages</span>
          <p class="detail-meta__text">{{ detail.spokenLanguages.join(', ') || 'No languages listed' }}</p>
        </div>
      </div>
    </div>

    <div v-else class="detail-panel__state">Select a movie to load full detail.</div>
  </aside>
</template>

<style scoped>
.detail-panel {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1.4rem;
  background: rgba(8, 12, 22, 0.62);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(18px);
  overflow: hidden;
}

.detail-panel__state {
  padding: 1.5rem;
  color: rgba(230, 236, 252, 0.82);
}

.detail-panel__state--error {
  color: #ffe3a6;
}

.detail-panel__content {
  display: grid;
  gap: 1.25rem;
  padding: 1.25rem;
}

.detail-panel__hero {
  display: grid;
  gap: 1rem;
}

.detail-panel__poster {
  width: 100%;
  max-width: 220px;
  border-radius: 1rem;
  object-fit: cover;
}

.detail-panel__copy {
  display: grid;
  gap: 0.8rem;
}

.detail-panel__eyebrow,
.detail-card__label,
.detail-meta__label {
  color: rgba(226, 234, 255, 0.7);
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.detail-panel__title,
.detail-card__value {
  margin: 0;
  color: #f8f5ee;
}

.detail-panel__description,
.detail-card__hint,
.detail-meta__text {
  margin: 0;
  color: rgba(230, 236, 252, 0.84);
  line-height: 1.65;
}

.detail-panel__actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.detail-panel__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.8rem 1rem;
  background: #ff7a59;
  color: #fffaf4;
  text-decoration: none;
  font-weight: 700;
}

.detail-panel__link--secondary {
  background: rgba(255, 255, 255, 0.1);
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.9rem;
}

.detail-card {
  padding: 1rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.04);
}

.detail-card__value {
  display: block;
  font-size: 1.45rem;
}

.detail-meta {
  display: grid;
  gap: 1rem;
}

.detail-meta__block {
  display: grid;
  gap: 0.35rem;
}

@media (min-width: 760px) {
  .detail-panel__hero {
    grid-template-columns: auto minmax(0, 1fr);
  }
}
</style>
