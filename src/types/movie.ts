export interface MovieSearchResult {
  id: string
  title: string
  year: number | null
  rank: number | null
  actors: string
  imagePoster: string | null
  imdbUrl: string
  imdbProxyUrl: string
  aka: string
}

export interface MovieDetail {
  id: string
  title: string
  originalTitle: string
  type: string
  description: string
  image: string | null
  rating: number | null
  voteCount: number | null
  contentRating: string
  year: number | null
  releaseDate: string
  runtime: string
  genres: string[]
  directors: string[]
  actors: string[]
  spokenLanguages: string[]
  rank: number | null
  plot: string
  trailerUrl: string
  trailerThumbnail: string | null
  imdbUrl: string
  worldwideGross: string
}
