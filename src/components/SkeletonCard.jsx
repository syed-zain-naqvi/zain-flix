export default function SkeletonCard() {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ background: 'var(--bg-card)' }}
      aria-hidden="true"
    >
      {/* Poster area */}
      <div
        className="skeleton w-full"
        style={{ aspectRatio: '2 / 3' }}
      />

      {/* Content area */}
      <div className="p-3 space-y-2">
        {/* Title */}
        <div className="skeleton h-4 w-3/4 rounded" />
        {/* Subtitle */}
        <div className="skeleton h-3 w-1/2 rounded" />
        {/* Rating row */}
        <div className="flex gap-2 pt-1">
          <div className="skeleton h-3 w-10 rounded" />
          <div className="skeleton h-3 w-10 rounded" />
        </div>
      </div>
    </div>
  )
}