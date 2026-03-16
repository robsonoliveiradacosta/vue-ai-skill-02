<script setup lang="ts">
import { computed } from 'vue'

import { getImageUrl, useTrendingMovies } from '../../composables/useTrendingMovies'
import MovieCard from './MovieCard.vue'

const {
  movies,
  isLoading,
  errorMessage,
  lastUpdated,
  activeWindow,
  heroMovie,
  topRatedMovie,
  averageRating,
  hasApiToken,
  fetchTrendingMovies,
  setWindow,
} = useTrendingMovies()

const heroBackdrop = computed(() => getImageUrl(heroMovie.value?.backdropPath ?? null))
const formattedUpdateTime = computed(() => {
  if (!lastUpdated.value) {
    return 'Waiting for first sync'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(lastUpdated.value))
})
</script>

<template>
  <section class="trending">
    <div class="trending__backdrop" :style="heroBackdrop ? { backgroundImage: `url(${heroBackdrop})` } : {}" />
    <div class="trending__overlay"></div>

    <div class="trending__content">
      <header class="hero">
        <div class="hero__copy">
          <p class="hero__eyebrow">TMDB powered discovery</p>
          <h1 class="hero__title">Trending Movies</h1>
          <p class="hero__description">
            Explore the titles people are watching right now with a cinematic layout, fast
            switching between daily and weekly trends, and a responsive grid built for browsing.
          </p>

          <div class="hero__actions">
            <button
              class="hero__toggle"
              :class="{ 'hero__toggle--active': activeWindow === 'day' }"
              type="button"
              @click="setWindow('day')"
            >
              Today
            </button>
            <button
              class="hero__toggle"
              :class="{ 'hero__toggle--active': activeWindow === 'week' }"
              type="button"
              @click="setWindow('week')"
            >
              This week
            </button>
            <button class="hero__refresh" type="button" @click="fetchTrendingMovies()">
              Refresh
            </button>
          </div>

          <p class="hero__status">
            <span>{{ isLoading ? 'Syncing movies...' : `Updated ${formattedUpdateTime}` }}</span>
            <span>{{ hasApiToken ? 'Live TMDB feed' : 'Fallback mode' }}</span>
          </p>
        </div>

        <article v-if="heroMovie" class="hero-feature">
          <p class="hero-feature__label">Featured now</p>
          <h2 class="hero-feature__title">{{ heroMovie.title }}</h2>
          <p class="hero-feature__overview">{{ heroMovie.overview }}</p>
        </article>
      </header>

      <div class="stats">
        <article class="stat-card">
          <span class="stat-card__label">Showing</span>
          <strong class="stat-card__value">{{ movies.length }}</strong>
          <span class="stat-card__hint">high-interest releases</span>
        </article>
        <article class="stat-card">
          <span class="stat-card__label">Average rating</span>
          <strong class="stat-card__value">{{ averageRating.toFixed(1) }}</strong>
          <span class="stat-card__hint">from current selection</span>
        </article>
        <article class="stat-card">
          <span class="stat-card__label">Top rated</span>
          <strong class="stat-card__value">{{ topRatedMovie?.title ?? 'Loading' }}</strong>
          <span class="stat-card__hint">best score in the feed</span>
        </article>
      </div>

      <p v-if="errorMessage" class="notice">{{ errorMessage }}</p>

      <div class="grid" aria-live="polite">
        <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.trending {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  padding: 2rem;
  background:
    radial-gradient(circle at top left, rgba(245, 173, 66, 0.26), transparent 28%),
    radial-gradient(circle at top right, rgba(87, 132, 255, 0.18), transparent 28%),
    linear-gradient(180deg, #07111f, #111827 55%, #1c1117);
}

.trending__backdrop,
.trending__overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.trending__backdrop {
  opacity: 0.16;
  background-position: center;
  background-size: cover;
  filter: saturate(1.2);
  transform: scale(1.08);
}

.trending__overlay {
  background: linear-gradient(180deg, rgba(7, 17, 31, 0.4), rgba(7, 17, 31, 0.92) 60%);
}

.trending__content {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  display: grid;
  gap: 1.5rem;
  align-items: end;
}

.hero__copy {
  display: grid;
  gap: 1rem;
}

.hero__eyebrow {
  margin: 0;
  color: #ffd479;
  font-size: 0.8rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.hero__title {
  margin: 0;
  color: #f8f5ee;
  font-size: clamp(3rem, 7vw, 5.8rem);
  line-height: 0.95;
}

.hero__description {
  max-width: 42rem;
  margin: 0;
  color: rgba(230, 236, 252, 0.84);
  font-size: 1.05rem;
  line-height: 1.7;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.hero__toggle,
.hero__refresh {
  border: 0;
  border-radius: 999px;
  padding: 0.85rem 1.2rem;
  font: inherit;
  cursor: pointer;
  transition:
    transform 180ms ease,
    background-color 180ms ease,
    color 180ms ease;
}

.hero__toggle {
  background: rgba(255, 255, 255, 0.08);
  color: #dbe5ff;
}

.hero__toggle--active {
  background: #ffd479;
  color: #111827;
}

.hero__refresh {
  background: #ff7a59;
  color: #fffaf4;
}

.hero__toggle:hover,
.hero__refresh:hover {
  transform: translateY(-1px);
}

.hero__status {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 0;
  color: rgba(226, 234, 255, 0.68);
}

.hero-feature,
.stat-card,
.notice {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(8, 12, 22, 0.62);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(18px);
}

.hero-feature {
  max-width: 34rem;
  padding: 1.35rem;
  border-radius: 1.4rem;
}

.hero-feature__label,
.stat-card__label {
  display: block;
  margin-bottom: 0.6rem;
  color: rgba(226, 234, 255, 0.7);
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero-feature__title,
.stat-card__value {
  margin: 0;
  color: #f8f5ee;
}

.hero-feature__title {
  font-size: 2rem;
}

.hero-feature__overview {
  margin: 0.85rem 0 0;
  color: rgba(230, 236, 252, 0.84);
  line-height: 1.65;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.stat-card {
  padding: 1.2rem;
  border-radius: 1.2rem;
}

.stat-card__value {
  display: block;
  font-size: 1.7rem;
}

.stat-card__hint {
  color: rgba(226, 234, 255, 0.74);
}

.notice {
  margin: 0;
  padding: 1rem 1.2rem;
  border-radius: 1rem;
  color: #ffe3a6;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.2rem;
}

@media (min-width: 920px) {
  .hero {
    grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  }
}

@media (max-width: 720px) {
  .trending {
    padding: 1.2rem;
  }

  .hero__title {
    font-size: clamp(2.7rem, 16vw, 4.4rem);
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
