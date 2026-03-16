import { computed, onMounted, shallowRef } from 'vue'

import { fallbackMovies } from '../data/fallbackMovies'
import type { MovieSearchResult } from '../types/movie'

interface ImdbSearchMovie {
  '#TITLE': string
  '#YEAR'?: number
  '#IMDB_ID': string
  '#RANK'?: number
  '#ACTORS'?: string
  '#AKA'?: string
  '#IMDB_URL': string
  '#IMDB_IV': string
  '#IMG_POSTER'?: string
}

interface ImdbSearchResponse {
  ok: boolean
  description: ImdbSearchMovie[]
  error_code: number
}

const apiBaseUrl = 'https://imdb.iamidiotareyoutoo.com'
const initialQuery = 'matrix'

function mapMovie(movie: ImdbSearchMovie): MovieSearchResult {
  return {
    id: movie['#IMDB_ID'],
    title: movie['#TITLE'],
    year: movie['#YEAR'] ?? null,
    rank: movie['#RANK'] ?? null,
    actors: movie['#ACTORS'] ?? '',
    imagePoster: movie['#IMG_POSTER'] ?? null,
    imdbUrl: movie['#IMDB_URL'],
    imdbProxyUrl: movie['#IMDB_IV'],
    aka: movie['#AKA'] ?? '',
  }
}

export function useMovieSearch() {
  const query = shallowRef(initialQuery)
  const submittedQuery = shallowRef(initialQuery)
  const movies = shallowRef<MovieSearchResult[]>([])
  const isLoading = shallowRef(true)
  const errorMessage = shallowRef('')
  const lastUpdated = shallowRef('')

  const heroMovie = computed(() => movies.value[0] ?? null)
  const topRankedMovie = computed(
    () =>
      movies.value.reduce<MovieSearchResult | null>(
        (best, movie) => {
          if (movie.rank === null) {
            return best
          }

          if (best === null || best.rank === null || movie.rank < best.rank) {
            return movie
          }

          return best
        },
        null,
      ),
  )
  const withPosterCount = computed(() => movies.value.filter((movie) => movie.imagePoster).length)

  async function searchMovies(nextQuery = submittedQuery.value) {
    const normalizedQuery = nextQuery.trim()

    if (!normalizedQuery) {
      errorMessage.value = 'Enter a movie title to search IMDb.'
      movies.value = []
      isLoading.value = false
      return
    }

    isLoading.value = true
    errorMessage.value = ''
    submittedQuery.value = normalizedQuery

    try {
      const searchParams = new URLSearchParams({ q: normalizedQuery })
      const response = await fetch(`${apiBaseUrl}/search?${searchParams.toString()}`, {
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error(`IMDb search failed with status ${response.status}`)
      }

      const data = (await response.json()) as ImdbSearchResponse
      if (!data.ok) {
        throw new Error(`IMDb search returned error code ${data.error_code}`)
      }

      movies.value = data.description.map(mapMovie)
      lastUpdated.value = new Date().toISOString()

      if (!movies.value.length) {
        errorMessage.value = `No matches found for "${normalizedQuery}".`
      }
    } catch (error) {
      movies.value = fallbackMovies
      lastUpdated.value = new Date().toISOString()
      errorMessage.value =
        error instanceof Error
          ? `${error.message}. Showing fallback search results instead.`
          : 'Unable to search IMDb right now. Showing fallback search results instead.'
    } finally {
      isLoading.value = false
    }
  }

  function submitSearch() {
    void searchMovies(query.value)
  }

  onMounted(() => {
    void searchMovies(initialQuery)
  })

  return {
    query,
    submittedQuery,
    movies,
    isLoading,
    errorMessage,
    lastUpdated,
    heroMovie,
    topRankedMovie,
    withPosterCount,
    submitSearch,
  }
}
