import { computed, onMounted, shallowRef } from 'vue'

import { fallbackMovies } from '../data/fallbackMovies'
import type { Movie } from '../types/movie'

type TrendingWindow = 'day' | 'week'

interface TmdbMovie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  popularity: number
  original_language: string
  adult: boolean
}

interface TmdbResponse {
  results: TmdbMovie[]
}

const imageBaseUrl = 'https://image.tmdb.org/t/p/w780'
const apiBaseUrl = 'https://api.themoviedb.org/3'

function mapMovie(movie: TmdbMovie): Movie {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    releaseDate: movie.release_date,
    rating: movie.vote_average,
    popularity: movie.popularity,
    language: movie.original_language.toUpperCase(),
    adult: movie.adult,
  }
}

export function getImageUrl(path: string | null) {
  return path ? `${imageBaseUrl}${path}` : ''
}

export function useTrendingMovies() {
  const movies = shallowRef<Movie[]>([])
  const isLoading = shallowRef(true)
  const errorMessage = shallowRef('')
  const lastUpdated = shallowRef('')
  const activeWindow = shallowRef<TrendingWindow>('week')

  const hasApiToken = computed(
    () =>
      Boolean(import.meta.env.VITE_TMDB_BEARER_TOKEN) || Boolean(import.meta.env.VITE_TMDB_API_KEY),
  )

  const heroMovie = computed(() => movies.value[0] ?? null)
  const topRatedMovie = computed(
    () =>
      movies.value.reduce<Movie | null>(
        (best, movie) => (best === null || movie.rating > best.rating ? movie : best),
        null,
      ),
  )
  const averageRating = computed(() => {
    if (!movies.value.length) {
      return 0
    }

    const total = movies.value.reduce((sum, movie) => sum + movie.rating, 0)
    return total / movies.value.length
  })

  async function fetchTrendingMovies() {
    isLoading.value = true
    errorMessage.value = ''

    const bearerToken = import.meta.env.VITE_TMDB_BEARER_TOKEN
    const apiKey = import.meta.env.VITE_TMDB_API_KEY

    if (!bearerToken && !apiKey) {
      movies.value = fallbackMovies
      lastUpdated.value = new Date().toISOString()
      errorMessage.value = 'Using curated fallback titles. Add a TMDB token to load live trends.'
      isLoading.value = false
      return
    }

    try {
      const searchParams = new URLSearchParams()
      if (apiKey) {
        searchParams.set('api_key', apiKey)
      }

      const response = await fetch(
        `${apiBaseUrl}/trending/movie/${activeWindow.value}?${searchParams.toString()}`,
        {
          headers: bearerToken
            ? {
                Authorization: `Bearer ${bearerToken}`,
                Accept: 'application/json',
              }
            : {
                Accept: 'application/json',
              },
        },
      )

      if (!response.ok) {
        throw new Error(`TMDB request failed with status ${response.status}`)
      }

      const data = (await response.json()) as TmdbResponse
      movies.value = data.results.map(mapMovie)
      lastUpdated.value = new Date().toISOString()
    } catch (error) {
      movies.value = fallbackMovies
      errorMessage.value =
        error instanceof Error
          ? `${error.message}. Showing curated fallback titles instead.`
          : 'Unable to load live trends. Showing curated fallback titles instead.'
      lastUpdated.value = new Date().toISOString()
    } finally {
      isLoading.value = false
    }
  }

  function setWindow(window: TrendingWindow) {
    if (activeWindow.value === window) {
      return
    }

    activeWindow.value = window
    void fetchTrendingMovies()
  }

  onMounted(() => {
    void fetchTrendingMovies()
  })

  return {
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
  }
}
