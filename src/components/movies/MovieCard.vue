<script setup lang="ts">
import { computed } from 'vue'

import type { MovieSearchResult } from '../../types/movie'

const props = defineProps<{
  movie: MovieSearchResult
}>()

const emit = defineEmits<{
  select: [id: string]
}>()

const releaseYear = computed(() => props.movie.year ?? 'TBA')
const posterUrl = computed(() => props.movie.imagePoster ?? '')
</script>

<template>
  <article class="movie-card">
    <div class="movie-card__poster-wrap">
      <img
        v-if="posterUrl"
        :src="posterUrl"
        :alt="`${movie.title} poster`"
        class="movie-card__poster"
      />
      <div v-else class="movie-card__poster movie-card__poster--fallback">
        <span>{{ releaseYear }}</span>
      </div>
      <div v-if="movie.rank !== null" class="movie-card__rating">#{{ movie.rank }}</div>
    </div>

      <div class="movie-card__content">
      <div class="movie-card__meta">
        <span>{{ releaseYear }}</span>
        <span v-if="movie.rank !== null">Rank #{{ movie.rank }}</span>
      </div>
      <h3 class="movie-card__title">{{ movie.title }}</h3>
      <p class="movie-card__overview">
        {{ movie.actors || 'Cast information not available for this result.' }}
      </p>
      <div class="movie-card__actions">
        <button class="movie-card__link" type="button" @click="emit('select', movie.id)">
          Details
        </button>
        <a class="movie-card__link" :href="movie.imdbUrl" target="_blank" rel="noreferrer">
          IMDb
        </a>
        <a class="movie-card__link movie-card__link--secondary" :href="movie.imdbProxyUrl" target="_blank" rel="noreferrer">
          Proxy page
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.movie-card {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1.4rem;
  background: rgba(10, 14, 24, 0.72);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(18px);
}

.movie-card__poster-wrap {
  position: relative;
  overflow: hidden;
  border-radius: 1rem;
  aspect-ratio: 2 / 3;
}

.movie-card__poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.movie-card__poster--fallback {
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at top, rgba(255, 196, 82, 0.6), transparent 35%),
    linear-gradient(160deg, #283655, #121a2b);
  color: rgba(255, 248, 235, 0.86);
  font-size: 1.1rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.movie-card__rating {
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  padding: 0.45rem 0.7rem;
  border-radius: 999px;
  background: rgba(5, 9, 17, 0.8);
  color: #ffd479;
  font-weight: 700;
}

.movie-card__content {
  display: grid;
  gap: 0.7rem;
}

.movie-card__meta {
  display: flex;
  gap: 0.7rem;
  color: rgba(228, 235, 255, 0.7);
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.movie-card__title {
  margin: 0;
  color: #f8f5ee;
  font-size: 1.3rem;
}

.movie-card__overview {
  margin: 0;
  color: rgba(228, 235, 255, 0.8);
  line-height: 1.6;
}

.movie-card__actions {
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
}

.movie-card__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 999px;
  padding: 0.6rem 0.9rem;
  background: #ffd479;
  color: #111827;
  font-weight: 700;
  text-decoration: none;
  font: inherit;
  cursor: pointer;
}

.movie-card__link--secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #f8f5ee;
}
</style>
