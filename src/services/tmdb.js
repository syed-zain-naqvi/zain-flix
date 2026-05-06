const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

export const IMG_BASE = 'https://image.tmdb.org/t/p'
export const IMG_W500 = `${IMG_BASE}/w500`
export const IMG_W780 = `${IMG_BASE}/w780`
export const IMG_ORIGINAL = `${IMG_BASE}/original`

/**
 * Core fetch wrapper with error handling
 */
async function tmdbFetch(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', 'en-US')
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      url.searchParams.set(key, val)
    }
  })

  const res = await fetch(url.toString())

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.status_message || `HTTP error: ${res.status}`)
  }

  return res.json()
}

/* ── Trending ──────────────────────────────────────── */
export const getTrending = (timeWindow = 'week', page = 1) =>
  tmdbFetch(`/trending/movie/${timeWindow}`, { page })

/* ── Popular ───────────────────────────────────────── */
export const getPopular = (page = 1) =>
  tmdbFetch('/movie/popular', { page })

/* ── Search ────────────────────────────────────────── */
export const searchMovies = (query, page = 1) =>
  tmdbFetch('/search/movie', { query, page, include_adult: false })

/* ── Movie Details ─────────────────────────────────── */
export const getMovieDetails = (id) =>
  tmdbFetch(`/movie/${id}`, { append_to_response: 'credits' })

/* ── Movie Videos (trailers) ───────────────────────── */
export const getMovieVideos = (id) =>
  tmdbFetch(`/movie/${id}/videos`)

/* ── Genres ────────────────────────────────────────── */
export const getGenres = () =>
  tmdbFetch('/genre/movie/list')

/* ── Discover by genre ─────────────────────────────── */
export const discoverByGenre = (genreId, page = 1) =>
  tmdbFetch('/discover/movie', {
    with_genres: genreId,
    sort_by: 'popularity.desc',
    page,
  })

/* ── Movie Credits ─────────────────────────────────── */
export const getMovieCredits = (id) =>
  tmdbFetch(`/movie/${id}/credits`)

/* ── Similar Movies ────────────────────────────────── */
export const getSimilarMovies = (id) =>
  tmdbFetch(`/movie/${id}/similar`)
