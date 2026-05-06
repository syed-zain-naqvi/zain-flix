export default function GenreFilter({ genres, activeGenre, onGenreChange }) {
  if (!genres || genres.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onGenreChange(null)}
        className={`genre-pill px-4 py-1.5 text-sm font-medium rounded-full border
                    transition-all duration-200
                    ${!activeGenre
                      ? 'active'
                      : 'border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white'
                    }`}
        style={
          !activeGenre
            ? {}
            : { borderColor: 'var(--border-color)' }
        }
      >
        All
      </button>

      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onGenreChange(genre.id)}
          className={`genre-pill px-4 py-1.5 text-sm font-medium rounded-full border
                      transition-all duration-200
                      ${activeGenre === genre.id
                        ? 'active'
                        : 'border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white'
                      }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  )
}