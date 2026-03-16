export interface Movie {
  id: number
  title: string
  overview: string
  posterPath: string | null
  backdropPath: string | null
  releaseDate: string
  rating: number
  popularity: number
  language: string
  adult: boolean
}
