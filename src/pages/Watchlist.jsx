import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Trash2, Film, ArrowLeft } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext'
import { useTrailer } from '../hooks/useTrailer'
import { sortMovies } from '../utils/helpers'
import MovieCard from '../components/MovieCard'
import TrailerModal from '../components/TrailerModal'
import SortBar from '../components/SortBar'

export default function Watchlist() {
  const { favorites, clearFavorites } = useFavorites()
  const [sortKey, setSortKey] = useState('popularity')
  const [showConfirmClear, setShowConfirmClear] = useState(false)

  const {
    trailerKey,
    isOpen: trailerOpen,
    loading: trailerLoading,
    error: trailerError,
    openTrailer,
    closeTrailer,
  } = useTrailer()

  const sorted = sortMovies(favorites, sortKey)

  const handleClearAll = () => {
    clearFavorites()
    setShowConfirmClear(false)
  }

  return (
    <div
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 page-enter"
      style={{ paddingTop: '5rem', paddingBottom: '4rem', minHeight: '100vh' }}
    >

      {/* Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6"
        style={{ borderBottom: '1px solid var(--border-color)' }}
      >
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm mb-3 transition-colors hover:text-white"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft size={14} />
            Back to Discover
          </Link>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(229,9,20,0.15)' }}
            >
              <Bookmark size={20} style={{ color: 'var(--accent)' }} />
            </div>
            <div>
              <h1
                className="font-display text-3xl md:text-4xl text-white"
                style={{ letterSpacing: '0.05em' }}
              >
                MY WATCHLIST
              </h1>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {favorites.length === 0
                  ? 'No movies saved yet'
                  : `${favorites.length} movie${favorites.length !== 1 ? 's' : ''} saved`}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        {favorites.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <SortBar sortKey={sortKey} onSortChange={setSortKey} />

            {/* Clear all */}
            {!showConfirmClear ? (
              <button
                onClick={() => setShowConfirmClear(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm
                           font-medium transition-all hover:bg-red-500/10"
                style={{
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <Trash2 size={14} />
                Clear All
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Are you sure?
                </span>
                <button
                  onClick={handleClearAll}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white
                             transition-all hover:brightness-110"
                  style={{ background: 'var(--accent)' }}
                >
                  Yes, clear
                </button>
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:bg-white/10"
                  style={{
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Empty state */}
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
            style={{ background: 'var(--bg-elevated)' }}
          >
            <Film size={40} style={{ color: 'var(--text-muted)' }} />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Your watchlist is empty
          </h2>
          <p
            className="text-sm mb-8 max-w-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Start browsing movies and click the bookmark icon to save them here.
          </p>
          <Link
            to="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm
                       transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            <Film size={16} />
            Browse Movies
          </Link>
        </div>
      ) : (
        /* Movie grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {sorted.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onPlayTrailer={openTrailer}
            />
          ))}
        </div>
      )}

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