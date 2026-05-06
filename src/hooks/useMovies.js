import { useState, useEffect, useCallback, useRef } from 'react'
import {
  getTrending,
  searchMovies,
  discoverByGenre,
  getGenres,
} from '../services/tmdb'

/**
 * Master hook for the Home page.
 * Handles: trending, search, genre filtering, pagination.
 */
export function useMovies() {
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [activeGenre, setActiveGenre] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Abort controller ref to cancel in-flight requests
  const abortRef = useRef(null)

  /* ── Fetch genres once on mount ─────────────────── */
  useEffect(() => {
    getGenres()
      .then((data) => setGenres(data.genres ?? []))
      .catch(() => {}) // genres are non-critical
  }, [])

  /* ── Main fetch logic ───────────────────────────── */
  const fetchMovies = useCallback(
    async (query, genreId, pageNum) => {
      // Cancel previous request
      if (abortRef.current) abortRef.current.abort()
      abortRef.current = new AbortController()

      setLoading(true)
      setError(null)

      try {
        let data

        if (query && query.trim().length > 0) {
          data = await searchMovies(query.trim(), pageNum)
        } else if (genreId) {
          data = await discoverByGenre(genreId, pageNum)
        } else {
          data = await getTrending('week', pageNum)
        }

        setMovies((prev) =>
          pageNum === 1 ? data.results ?? [] : [...prev, ...(data.results ?? [])]
        )
        setTotalPages(data.total_pages ?? 1)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load movies. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    },
    []
  )

  /* ── Trigger fetch when inputs change ───────────── */
  useEffect(() => {
    fetchMovies(searchQuery, activeGenre, page)
  }, [fetchMovies, searchQuery, activeGenre, page])

  /* ── Handlers ───────────────────────────────────── */
  const handleSearch = useCallback((query) => {
    setSearchQuery(query)
    setPage(1)
    setMovies([])
    setActiveGenre(null)
  }, [])

  const handleGenreChange = useCallback((genreId) => {
    setActiveGenre((prev) => (prev === genreId ? null : genreId))
    setPage(1)
    setMovies([])
    setSearchQuery('')
  }, [])

  const loadMore = useCallback(() => {
    if (page < totalPages) setPage((p) => p + 1)
  }, [page, totalPages])

  const retry = useCallback(() => {
    fetchMovies(searchQuery, activeGenre, page)
  }, [fetchMovies, searchQuery, activeGenre, page])

  return {
    movies,
    genres,
    loading,
    error,
    page,
    totalPages,
    activeGenre,
    searchQuery,
    handleSearch,
    handleGenreChange,
    loadMore,
    retry,
    hasMore: page < totalPages,
  }
}
