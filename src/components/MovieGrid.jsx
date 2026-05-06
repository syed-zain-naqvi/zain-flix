import MovieCard from './MovieCard'
import SkeletonCard from './SkeletonCard'

const SKELETON_COUNT = 20

export default function MovieGrid({
  movies,
  loading,
  onPlayTrailer,
  emptyMessage = 'No movies found.',
}) {
  // Initial loading state (no movies yet)
  if (loading && movies.length === 0) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  // Empty state
  if (!loading && movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg
          width="56"
          height="56"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M11 8v3M11 14h.01" />
        </svg>
        <p className="text-lg font-medium" style={{ color: 'var(--text-secondary)' }}>
          {emptyMessage}
        </p>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          Try a different search or genre.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 page-enter">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onPlayTrailer={onPlayTrailer}
          />
        ))}
      </div>

      {/* Load-more skeleton row */}
      {loading && movies.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
          {Array.from({ length: 5 }, (_, i) => (
            <SkeletonCard key={`more-${i}`} />
          ))}
        </div>
      )}
    </>
  )
}