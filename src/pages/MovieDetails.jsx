import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  Bookmark,
  BookmarkCheck,
  Play,
  TrendingUp,
  DollarSign,
} from 'lucide-react'
import { getMovieDetails, getSimilarMovies } from '../services/tmdb'
import { useTrailer } from '../hooks/useTrailer'
import { useFavorites } from '../context/FavoritesContext'
import TrailerModal from '../components/TrailerModal'
import MovieCard from '../components/MovieCard'
import ErrorMessage from '../components/ErrorMessage'
import {
  backdropUrl,
  posterUrl,
  formatDate,
  formatRuntime,
  formatRating,
  getRatingClass,
  formatMoney,
  formatYear,
} from '../utils/helpers'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const {
    trailerKey,
    isOpen: trailerOpen,
    loading: trailerLoading,
    error: trailerError,
    openTrailer,
    closeTrailer,
  } = useTrailer()

  const favorite = movie ? isFavorite(movie.id) : false

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    setMovie(null)
    setSimilar([])

    Promise.all([
      getMovieDetails(id),
      getSimilarMovies(id),
    ])
      .then(([details, sim]) => {
        setMovie(details)
        setSimilar((sim.results ?? []).slice(0, 10))
      })
      .catch((err) => {
        setError(err.message || 'Failed to load movie details.')
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleFavoriteToggle = () => {
    if (!movie) return
    if (favorite) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ paddingTop: '4rem' }}
      >
        <div className="text-center">
          <div
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
          />
          <p style={{ color: 'var(--text-secondary)' }}>Loading movie details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-16"
        style={{ paddingTop: '6rem' }}
      >
        <ErrorMessage message={error} onRetry={() => navigate(0)} />
        <div className="text-center mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm"
            style={{ color: 'var(--accent)' }}
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  if (!movie) return null

  const backdrop = backdropUrl(movie.backdrop_path)
  const poster = posterUrl(movie.poster_path, 'w500')
  const genres = movie.genres ?? []
  const cast = (movie.credits?.cast ?? []).slice(0, 8)
  const directors = (movie.credits?.crew ?? []).filter(
    (c) => c.job === 'Director'
  )

  return (
    <div className="min-h-screen" style={{ paddingTop: '64px' }}>

      {/* ── Backdrop hero ─────────────────────────── */}
      <div className="relative w-full h-56 md:h-80 lg:h-96 overflow-hidden">
        {backdrop ? (
          <img
            src={backdrop}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div style={{ background: 'var(--bg-card)', width: '100%', height: '100%' }} />
        )}
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(15,15,15,0.7) 0%, transparent 70%)',
          }}
        />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 rounded-lg
                     text-sm font-medium transition-colors hover:bg-white/15"
          style={{ background: 'rgba(0,0,0,0.55)', color: '#fff' }}
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </div>

      {/* ── Main content ──────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">

          {/* ── Poster ────────────────────────────── */}
          <div className="flex-shrink-0 w-40 md:w-56 mx-auto md:mx-0">
            <div
              className="w-full rounded-xl overflow-hidden"
              style={{
                aspectRatio: '2/3',
                boxShadow: 'var(--shadow-card)',
                border: '2px solid var(--border-color)',
              }}
            >
              {poster ? (
                <img src={poster} alt={movie.title} className="w-full h-full object-cover" />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: 'var(--bg-elevated)' }}
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* ── Details ───────────────────────────── */}
          <div className="flex-1 min-w-0 pt-0 md:pt-24">

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-0.5 text-xs font-medium rounded-full"
                    style={{
                      background: 'rgba(229,9,20,0.12)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(229,9,20,0.25)',
                    }}
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1
              className="font-display text-3xl md:text-4xl lg:text-5xl text-white mb-2 leading-none"
              style={{ letterSpacing: '0.02em' }}
            >
              {movie.title}
            </h1>

            {movie.tagline && (
              <p
                className="text-sm italic mb-4"
                style={{ color: 'var(--text-muted)' }}
              >
                "{movie.tagline}"
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span
                className={`flex items-center gap-1.5 font-bold text-lg ${getRatingClass(
                  movie.vote_average
                )}`}
              >
                <Star size={18} fill="currentColor" />
                {formatRating(movie.vote_average)}
                <span
                  className="text-sm font-normal"
                  style={{ color: 'var(--text-muted)' }}
                >
                  / 10
                </span>
              </span>

              <span
                className="flex items-center gap-1.5 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Calendar size={14} />
                {formatDate(movie.release_date)}
              </span>

              {movie.runtime > 0 && (
                <span
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Clock size={14} />
                  {formatRuntime(movie.runtime)}
                </span>
              )}

              {movie.vote_count > 0 && (
                <span
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <TrendingUp size={14} />
                  {(movie.vote_count / 1000).toFixed(1)}K votes
                </span>
              )}
            </div>

            {/* Overview */}
            {movie.overview && (
              <div className="mb-6">
                <h2 className="text-xs font-semibold uppercase tracking-widest mb-2"
                  style={{ color: 'var(--text-muted)' }}>
                  Overview
                </h2>
                <p
                  className="text-sm md:text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {movie.overview}
                </p>
              </div>
            )}

            {/* Director */}
            {directors.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--text-muted)' }}>
                  Director:
                </span>
                <span className="ml-2 text-sm text-white">
                  {directors.map((d) => d.name).join(', ')}
                </span>
              </div>
            )}

            {/* Budget / Revenue */}
            {(movie.budget > 0 || movie.revenue > 0) && (
              <div className="flex flex-wrap gap-6 mb-6">
                {movie.budget > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1"
                      style={{ color: 'var(--text-muted)' }}>
                      Budget
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {formatMoney(movie.budget)}
                    </p>
                  </div>
                )}
                {movie.revenue > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1"
                      style={{ color: 'var(--text-muted)' }}>
                      Revenue
                    </p>
                    <p className="text-sm font-semibold" style={{ color: '#22c55e' }}>
                      {formatMoney(movie.revenue)}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openTrailer(movie.id)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm
                           transition-all duration-200 hover:brightness-110 active:scale-95"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                <Play size={16} fill="#fff" />
                Watch Trailer
              </button>

              <button
                onClick={handleFavoriteToggle}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm
                           transition-all duration-200 hover:bg-white/15 active:scale-95"
                style={{
                  background: favorite
                    ? 'rgba(229,9,20,0.15)'
                    : 'var(--bg-elevated)',
                  color: favorite ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${favorite ? 'var(--accent)' : 'var(--border-color)'}`,
                }}
              >
                {favorite
                  ? <BookmarkCheck size={16} />
                  : <Bookmark size={16} />
                }
                {favorite ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>

        {/* ── Cast ─────────────────────────────────── */}
        {cast.length > 0 && (
          <section className="mt-14">
            <h2
              className="font-display text-2xl text-white mb-5"
              style={{ letterSpacing: '0.05em' }}
            >
              TOP CAST
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
              {cast.map((person) => (
                <div key={person.id} className="text-center">
                  <div
                    className="w-full rounded-xl overflow-hidden mb-2"
                    style={{ aspectRatio: '1/1', background: 'var(--bg-card)' }}
                  >
                    {person.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                        alt={person.name}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-medium text-white leading-tight line-clamp-2">
                    {person.name}
                  </p>
                  <p
                    className="text-xs line-clamp-1 mt-0.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {person.character}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Similar movies ───────────────────────── */}
        {similar.length > 0 && (
          <section className="mt-14">
            <h2
              className="font-display text-2xl text-white mb-5"
              style={{ letterSpacing: '0.05em' }}
            >
              MORE LIKE THIS
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {similar.map((m) => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  onPlayTrailer={openTrailer}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Trailer modal */}
      <TrailerModal
        trailerKey={trailerKey}
        isOpen={trailerOpen || trailerLoading}
        onClose={closeTrailer}
        error={trailerError}
      />

      {trailerLoading && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center modal-backdrop"
          style={{ background: 'rgba(0,0,0,0.6)' }}
        >
          <div
            className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
            style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
          />
        </div>
      )}
    </div>
  )
}