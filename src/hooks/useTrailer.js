import { useState, useCallback } from 'react'
import { getMovieVideos } from '../services/tmdb'

/**
 * Provides trailer key fetching and modal open/close state.
 */
export function useTrailer() {
  const [trailerKey, setTrailerKey] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const openTrailer = useCallback(async (movieId) => {
    setLoading(true)
    setError(null)

    try {
      const data = await getMovieVideos(movieId)
      const videos = data.results ?? []

      // Prefer official YouTube trailers, fallback to teasers
      const trailer =
        videos.find(
          (v) =>
            v.site === 'YouTube' &&
            v.type === 'Trailer' &&
            v.official
        ) ||
        videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
        videos.find((v) => v.site === 'YouTube' && v.type === 'Teaser') ||
        videos.find((v) => v.site === 'YouTube')

      if (trailer) {
        setTrailerKey(trailer.key)
        setIsOpen(true)
      } else {
        setError('No trailer available for this movie.')
      }
    } catch (err) {
      setError(err.message || 'Failed to load trailer.')
    } finally {
      setLoading(false)
    }
  }, [])

  const closeTrailer = useCallback(() => {
    setIsOpen(false)
    setTrailerKey(null)
    setError(null)
  }, [])

  return {
    trailerKey,
    isOpen,
    loading,
    error,
    openTrailer,
    closeTrailer,
  }
}
