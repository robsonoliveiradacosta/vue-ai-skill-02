<script setup lang="ts">
import { computed } from 'vue'

import { getImageUrl } from '../../composables/useTrendingMovies'
import type { Movie } from '../../types/movie'

const props = defineProps<{
  movie: Movie
}>()

const releaseYear = computed(() => props.movie.releaseDate.slice(0, 4) || 'TBA')
const posterUrl = computed(() => getImageUrl(props.movie.posterPath))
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
      <div class="movie-card__rating">{{ movie.rating.toFixed(1) }}</div>
    </div>

    <div class="movie-card__content">
      <div class="movie-card__meta">
        <span>{{ releaseYear }}</span>
        <span>{{ movie.language }}</span>
      </div>
      <h3 class="movie-card__title">{{ movie.title }}</h3>
      <p class="movie-card__overview">{{ movie.overview }}</p>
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
</style>
