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
