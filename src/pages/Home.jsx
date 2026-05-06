import { useState, useCallback } from 'react'
import { useMovies } from '../hooks/useMovies'
import { useTrailer } from '../hooks/useTrailer'
import { sortMovies } from '../utils/helpers'
import HeroSection from '../components/HeroSection'
import SearchBar from '../components/SearchBar'
import GenreFilter from '../components/GenreFilter'
import SortBar from '../components/SortBar'
import MovieGrid from '../components/MovieGrid'
import TrailerModal from '../components/TrailerModal'
import ErrorMessage from '../components/ErrorMessage'
import { ChevronDown, TrendingUp } from 'lucide-react'

export default function Home() {
  const [sortKey, setSortKey] = useState('popularity')

  const {
    movies,
    genres,
    loading,
    error,
    activeGenre,
    searchQuery,
    handleSearch,
    handleGenreChange,
    loadMore,
    retry,
    hasMore,
  } = useMovies()

  const {
    trailerKey,
    isOpen: trailerOpen,
    loading: trailerLoading,
    error: trailerError,
    openTrailer,
    closeTrailer,
  } = useTrailer()

  const sortedMovies = sortMovies(movies, sortKey)

  const handleSortChange = useCallback((key) => {
    setSortKey(key)
  }, [])

  // Derive page section title
  const getSectionTitle = () => {
    if (searchQuery) return `Results for "${searchQuery}"`
    if (activeGenre && genres.length) {
      const genre = genres.find((g) => g.id === activeGenre)
      return genre ? `${genre.name} Movies` : 'Genre Movies'
    }
    return 'Trending This Week'
  }

  return (
    <>
      {/* Hero — only show when not searching */}
      {!searchQuery && (
        <HeroSection onPlayTrailer={openTrailer} />
      )}

      {/* Main content area */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ paddingTop: searchQuery ? '6rem' : '2rem', paddingBottom: '4rem' }}
      >

        {/* ── Controls bar ───────────────────────── */}
        <div
          className="flex flex-col gap-4 mb-6 pb-5"
          style={{ borderBottom: '1px solid var(--border-color)' }}
        >
          {/* Search */}
          <SearchBar onSearch={handleSearch} initialValue={searchQuery} />

          {/* Genres */}
          <div className="overflow-x-auto pb-1 -mx-1 px-1">
            <GenreFilter
              genres={genres}
              activeGenre={activeGenre}
              onGenreChange={handleGenreChange}
            />
          </div>
        </div>

        {/* ── Section header ──────────────────────── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2
            className="font-display text-2xl md:text-3xl tracking-wide flex items-center gap-2"
            style={{ color: '#fff', letterSpacing: '0.05em' }}
          >
            {!searchQuery && !activeGenre && (
              <TrendingUp size={22} style={{ color: 'var(--accent)' }} />
            )}
            {getSectionTitle()}
          </h2>

          {/* Sort controls */}
          <div className="overflow-x-auto">
            <SortBar sortKey={sortKey} onSortChange={handleSortChange} />
          </div>
        </div>

        {/* ── Results count ───────────────────────── */}
        {!loading && movies.length > 0 && (
          <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
            Showing {sortedMovies.length.toLocaleString()} movies
          </p>
        )}

        {/* ── Error state ─────────────────────────── */}
        {error ? (
          <ErrorMessage message={error} onRetry={retry} />
        ) : (
          <>
            {/* Movie grid */}
            <MovieGrid
              movies={sortedMovies}
              loading={loading}
              onPlayTrailer={openTrailer}
              emptyMessage={
                searchQuery
                  ? `No results for "${searchQuery}"`
                  : 'No movies found'
              }
            />

            {/* Load more */}
            {hasMore && !loading && movies.length > 0 && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={loadMore}
                  className="flex items-center gap-2 px-8 py-3 rounded-xl font-medium text-sm
                             transition-all duration-200 hover:brightness-110 active:scale-95"
                  style={{
                    background: 'var(--bg-elevated)',
                    color: '#fff',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <ChevronDown size={16} />
                  Load More Movies
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Trailer modal */}
      <TrailerModal
        trailerKey={trailerKey}
        isOpen={trailerOpen || trailerLoading}
        onClose={closeTrailer}
        error={trailerError}
      />

      {/* Trailer loading spinner overlay */}
      {trailerLoading && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center modal-backdrop"
          style={{ background: 'rgba(0,0,0,0.6)' }}
        >
          <div className="text-center">
            <div
              className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-3"
              style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
            />
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Loading trailer...
            </p>
          </div>
        </div>
      )}
    </>
  )
}