import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, BookmarkCheck, Play, Star } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext'
import { posterUrl, formatYear, formatRating, getRatingClass } from '../utils/helpers'

export default function MovieCard({ movie, onPlayTrailer }) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const favorite = isFavorite(movie.id)
  const poster = posterUrl(movie.poster_path)
  const rating = formatRating(movie.vote_average)
  const year = formatYear(movie.release_date)

  const handleFavoriteToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (favorite) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
  }

  const handlePlayTrailer = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onPlayTrailer) onPlayTrailer(movie.id)
  }

  return (
    <article
      className="movie-card group relative rounded-xl overflow-hidden cursor-pointer
                 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-[1.02]"
      style={{
        background: 'var(--bg-card)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="card-glow" />

      {/* Poster */}
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="relative overflow-hidden" style={{ aspectRatio: '2 / 3' }}>
          {/* Loading placeholder */}
          {!imgLoaded && (
            <div
              className="absolute inset-0 skeleton flex items-center justify-center"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                style={{ color: 'var(--text-muted)' }}
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
            </div>
          )}

          {/* Actual poster */}
          {poster && !imgError ? (
            <img
              src={poster}
              alt={movie.title}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              <span className="text-xs leading-tight line-clamp-2">{movie.title}</span>
            </div>
          )}

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0
                       group-hover:opacity-100 transition-opacity duration-250"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            <button
              onClick={handlePlayTrailer}
              className="w-12 h-12 rounded-full flex items-center justify-center
                         transition-transform duration-200 hover:scale-110 active:scale-95"
              style={{ background: 'var(--accent)' }}
              aria-label={`Play trailer for ${movie.title}`}
            >
              <Play size={20} fill="#fff" color="#fff" />
            </button>
          </div>

          {/* Top badges */}
          <div className="absolute top-2 left-2 right-2 flex items-start justify-between">
            {/* Rating */}
            <span
              className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold"
              style={{ background: 'rgba(0,0,0,0.75)' }}
            >
              <Star size={11} fill="#f59e0b" color="#f59e0b" />
              <span className={getRatingClass(movie.vote_average)}>{rating}</span>
            </span>

            {/* Favorite button */}
            <button
              onClick={handleFavoriteToggle}
              className="p-1.5 rounded-md transition-all duration-200 hover:scale-110 active:scale-95"
              style={{
                background: favorite ? 'var(--accent)' : 'rgba(0,0,0,0.75)',
              }}
              aria-label={favorite ? 'Remove from watchlist' : 'Add to watchlist'}
            >
              {favorite
                ? <BookmarkCheck size={14} color="#fff" />
                : <Bookmark size={14} color="#fff" />
              }
            </button>
          </div>
        </div>

        {/* Card footer */}
        <div className="p-3">
          <h3
            className="text-sm font-semibold leading-tight line-clamp-2 mb-1"
            style={{ color: 'var(--text-primary)' }}
            title={movie.title}
          >
            {movie.title}
          </h3>

          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {year}
            </span>
            {movie.vote_count > 0 && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {movie.vote_count.toLocaleString()} votes
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}