import { computed, onMounted, shallowRef } from 'vue'

import { fallbackMovies } from '../data/fallbackMovies'
import type { MovieDetail, MovieSearchResult } from '../types/movie'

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

interface ImdbDetailResponse {
  ok: boolean
  error_code: number
  imdbId: string
  short?: {
    url?: string
    name?: string
    image?: string
    description?: string
    aggregateRating?: {
      ratingValue?: number
      ratingCount?: number
    }
    contentRating?: string
    datePublished?: string
    genre?: string[]
    actor?: Array<{ name?: string }>
    director?: Array<{ name?: string }>
    trailer?: {
      url?: string
      thumbnailUrl?: string
    }
    duration?: string
  }
  top?: {
    titleText?: { text?: string }
    originalTitleText?: { text?: string }
    titleType?: { text?: string }
    releaseYear?: { year?: number | null }
    releaseDate?: { day?: number; month?: number; year?: number; country?: { text?: string } }
    runtime?: { displayableProperty?: { value?: { plainText?: string } } }
    ratingsSummary?: { aggregateRating?: number; voteCount?: number }
    meterRanking?: { currentRank?: number }
    plot?: { plotText?: { plainText?: string } }
    genres?: { genres?: Array<{ text?: string }> }
    primaryImage?: { url?: string }
    spokenLanguages?: { spokenLanguages?: Array<{ text?: string }> }
    directors?: Array<{ credits?: Array<{ name?: { nameText?: { text?: string } } }> }>
    cast?: {
      edges?: Array<{ node?: { name?: { nameText?: { text?: string } } } }>
    }
    worldwideGross?: { total?: { amount?: number; currency?: string } }
    certificate?: { rating?: string }
  }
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

function formatReleaseDate(detail: ImdbDetailResponse['top']) {
  const releaseDate = detail?.releaseDate

  if (!releaseDate?.year) {
    return ''
  }

  const month = releaseDate.month ? String(releaseDate.month).padStart(2, '0') : '01'
  const day = releaseDate.day ? String(releaseDate.day).padStart(2, '0') : '01'
  const date = `${releaseDate.year}-${month}-${day}`
  return releaseDate.country?.text ? `${date} (${releaseDate.country.text})` : date
}

function formatMoney(amount?: number, currency?: string) {
  if (!amount) {
    return ''
  }

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency ?? 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `${currency ?? 'USD'} ${amount}`
  }
}

function mapMovieDetail(data: ImdbDetailResponse): MovieDetail {
  const top = data.top
  const short = data.short

  return {
    id: data.imdbId,
    title: top?.titleText?.text ?? short?.name ?? 'Unknown title',
    originalTitle: top?.originalTitleText?.text ?? short?.name ?? '',
    type: top?.titleType?.text ?? 'Title',
    description: short?.description ?? '',
    image: top?.primaryImage?.url ?? short?.image ?? null,
    rating: top?.ratingsSummary?.aggregateRating ?? short?.aggregateRating?.ratingValue ?? null,
    voteCount: top?.ratingsSummary?.voteCount ?? short?.aggregateRating?.ratingCount ?? null,
    contentRating: top?.certificate?.rating ?? short?.contentRating ?? '',
    year: top?.releaseYear?.year ?? null,
    releaseDate: formatReleaseDate(top),
    runtime: top?.runtime?.displayableProperty?.value?.plainText ?? short?.duration ?? '',
    genres:
      top?.genres?.genres?.map((genre) => genre.text).filter((genre): genre is string => Boolean(genre)) ??
      short?.genre ??
      [],
    directors:
      top?.directors
        ?.flatMap((director) => director.credits ?? [])
        .map((credit) => credit.name?.nameText?.text)
        .filter((name): name is string => Boolean(name)) ??
      short?.director?.map((person) => person.name).filter((name): name is string => Boolean(name)) ??
      [],
    actors:
      top?.cast?.edges
        ?.map((edge) => edge.node?.name?.nameText?.text)
        .filter((name): name is string => Boolean(name))
        .slice(0, 8) ??
      short?.actor?.map((person) => person.name).filter((name): name is string => Boolean(name)) ??
      [],
    spokenLanguages:
      top?.spokenLanguages?.spokenLanguages
        ?.map((language) => language.text)
        .filter((name): name is string => Boolean(name)) ?? [],
    rank: top?.meterRanking?.currentRank ?? null,
    plot: top?.plot?.plotText?.plainText ?? '',
    trailerUrl: short?.trailer?.url ?? '',
    trailerThumbnail: short?.trailer?.thumbnailUrl ?? null,
    imdbUrl: short?.url ?? '',
    worldwideGross: formatMoney(top?.worldwideGross?.total?.amount, top?.worldwideGross?.total?.currency),
  }
}

export function useMovieSearch() {
  const query = shallowRef(initialQuery)
  const submittedQuery = shallowRef(initialQuery)
  const movies = shallowRef<MovieSearchResult[]>([])
  const isLoading = shallowRef(true)
  const errorMessage = shallowRef('')
  const lastUpdated = shallowRef('')
  const selectedMovieId = shallowRef('')
  const movieDetail = shallowRef<MovieDetail | null>(null)
  const isDetailLoading = shallowRef(false)
  const detailErrorMessage = shallowRef('')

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
      const firstMovieId = movies.value[0]?.id

      if (firstMovieId) {
        await fetchMovieDetail(firstMovieId)
      } else {
        selectedMovieId.value = ''
        movieDetail.value = null
      }

      if (!movies.value.length) {
        errorMessage.value = `No matches found for "${normalizedQuery}".`
      }
    } catch (error) {
      movies.value = fallbackMovies
      lastUpdated.value = new Date().toISOString()
      const fallbackMovieId = fallbackMovies[0]?.id
      if (fallbackMovieId) {
        await fetchMovieDetail(fallbackMovieId)
      }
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

  async function fetchMovieDetail(movieId: string) {
    selectedMovieId.value = movieId
    isDetailLoading.value = true
    detailErrorMessage.value = ''

    try {
      const searchParams = new URLSearchParams({ tt: movieId })
      const response = await fetch(`${apiBaseUrl}/search?${searchParams.toString()}`, {
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        throw new Error(`IMDb detail failed with status ${response.status}`)
      }

      const data = (await response.json()) as ImdbDetailResponse
      if (!data.ok) {
        throw new Error(`IMDb detail returned error code ${data.error_code}`)
      }

      movieDetail.value = mapMovieDetail(data)
    } catch (error) {
      movieDetail.value = null
      detailErrorMessage.value =
        error instanceof Error ? error.message : 'Unable to load the selected movie detail.'
    } finally {
      isDetailLoading.value = false
    }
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
    selectedMovieId,
    movieDetail,
    isDetailLoading,
    detailErrorMessage,
    fetchMovieDetail,
  }
}
