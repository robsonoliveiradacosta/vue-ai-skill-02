<script setup lang="ts">
import { computed } from 'vue'

import { useMovieSearch } from '../../composables/useMovieSearch'
import MovieCard from './MovieCard.vue'
import MovieDetailPanel from './MovieDetailPanel.vue'

const { query, submittedQuery, movies, isLoading, errorMessage, lastUpdated, heroMovie, topRankedMovie, withPosterCount, submitSearch, selectedMovieId, movieDetail, isDetailLoading, detailErrorMessage, fetchMovieDetail } =
  useMovieSearch()

const formattedUpdateTime = computed(() => {
  if (!lastUpdated.value) {
    return 'Waiting for first results'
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
  <section class="search">
    <div class="search__glow search__glow--amber"></div>
    <div class="search__glow search__glow--blue"></div>

    <div class="search__content">
      <header class="hero">
        <div class="hero__copy">
          <p class="hero__eyebrow">IMDb instant lookup</p>
          <h1 class="hero__title">Search Movies</h1>
          <p class="hero__description">
            Search the IMDb proxy catalog and scan posters, cast names, and title rank in a
            faster, cleaner browsing layout.
          </p>

          <form class="search-form" @submit.prevent="submitSearch">
            <label class="search-form__label" for="movie-search">Find a title</label>
            <div class="search-form__controls">
              <input
                id="movie-search"
                v-model="query"
                class="search-form__input"
                type="search"
                name="movie-search"
                placeholder="Search IMDb titles"
                autocomplete="off"
              />
              <button class="search-form__button" type="submit">Search</button>
            </div>
          </form>

          <p class="hero__status">
            <span>{{ isLoading ? 'Searching IMDb...' : `Updated ${formattedUpdateTime}` }}</span>
            <span>Query: {{ submittedQuery }}</span>
          </p>
        </div>

        <article v-if="heroMovie" class="hero-feature">
          <p class="hero-feature__label">Top result</p>
          <h2 class="hero-feature__title">{{ heroMovie.title }}</h2>
          <p class="hero-feature__overview">
            {{ heroMovie.actors || 'Cast information not provided for this result.' }}
          </p>
          <a class="hero-feature__link" :href="heroMovie.imdbUrl" target="_blank" rel="noreferrer">
            Open on IMDb
          </a>
        </article>
      </header>

      <div class="stats">
        <article class="stat-card">
          <span class="stat-card__label">Results</span>
          <strong class="stat-card__value">{{ movies.length }}</strong>
          <span class="stat-card__hint">matching titles</span>
        </article>
        <article class="stat-card">
          <span class="stat-card__label">With posters</span>
          <strong class="stat-card__value">{{ withPosterCount }}</strong>
          <span class="stat-card__hint">ready for browsing</span>
        </article>
        <article class="stat-card">
          <span class="stat-card__label">Best rank</span>
          <strong class="stat-card__value">{{ topRankedMovie?.rank ?? 'N/A' }}</strong>
          <span class="stat-card__hint">{{ topRankedMovie?.title ?? 'No ranked title yet' }}</span>
        </article>
      </div>

      <p v-if="errorMessage" class="notice">{{ errorMessage }}</p>

      <div class="results-layout">
        <div class="grid" aria-live="polite">
          <MovieCard
            v-for="movie in movies"
            :key="movie.id"
            :movie="movie"
            @select="fetchMovieDetail"
          />
        </div>
        <MovieDetailPanel
          :detail="movieDetail"
          :is-loading="isDetailLoading"
          :error-message="detailErrorMessage"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.search {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  padding: 2rem;
  background:
    radial-gradient(circle at top, rgba(255, 146, 74, 0.18), transparent 28%),
    linear-gradient(180deg, #07131f, #101726 58%, #181117);
}

.search__glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(70px);
  opacity: 0.6;
}

.search__glow--amber {
  top: -5rem;
  left: -2rem;
  width: 16rem;
  height: 16rem;
  background: rgba(255, 173, 92, 0.34);
}

.search__glow--blue {
  right: -4rem;
  top: 8rem;
  width: 18rem;
  height: 18rem;
  background: rgba(85, 131, 255, 0.22);
}

.search__content {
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

.search-form {
  display: grid;
  gap: 0.7rem;
}

.search-form__label {
  color: rgba(226, 234, 255, 0.72);
  font-size: 0.84rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.search-form__controls {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.search-form__input {
  flex: 1 1 260px;
  min-width: 0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 0.95rem 1.15rem;
  background: rgba(255, 255, 255, 0.08);
  color: #f8f5ee;
  font: inherit;
}

.search-form__input::placeholder {
  color: rgba(226, 234, 255, 0.54);
}

.search-form__button,
.hero-feature__link {
  border: 0;
  border-radius: 999px;
  padding: 0.95rem 1.25rem;
  background: #ff7a59;
  color: #fffaf4;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 180ms ease,
    opacity 180ms ease;
}

.search-form__button:hover,
.hero-feature__link:hover {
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
  display: grid;
  gap: 0.9rem;
  max-width: 34rem;
  padding: 1.35rem;
  border-radius: 1.4rem;
}

.hero-feature__label,
.stat-card__label {
  display: block;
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
  margin: 0;
  color: rgba(230, 236, 252, 0.84);
  line-height: 1.65;
}

.hero-feature__link {
  justify-self: start;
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

.results-layout {
  display: grid;
  gap: 1.2rem;
}

@media (min-width: 1080px) {
  .results-layout {
    grid-template-columns: minmax(0, 1.3fr) minmax(320px, 0.7fr);
    align-items: start;
  }
}

@media (min-width: 920px) {
  .hero {
    grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  }
}

@media (max-width: 720px) {
  .search {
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
