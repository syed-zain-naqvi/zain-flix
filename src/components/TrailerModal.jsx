import { useEffect, useCallback } from 'react'
import { X, AlertTriangle } from 'lucide-react'

export default function TrailerModal({ trailerKey, isOpen, onClose, error }) {
  // Close on Escape key
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-backdrop
                 animate-fade-in"
      style={{ background: 'rgba(0, 0, 0, 0.88)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Trailer player"
    >
      {/* Modal panel */}
      <div
        className="relative w-full max-w-4xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between mb-3 px-1">
          <span
            className="text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            Official Trailer
          </span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors hover:bg-white/10"
            aria-label="Close trailer"
          >
            <X size={20} color="#fff" />
          </button>
        </div>

        {/* Video or error */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--glass-border)',
          }}
        >
          {error ? (
            <div
              className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center"
              style={{ minHeight: '300px' }}
            >
              <AlertTriangle size={40} style={{ color: 'var(--accent)' }} />
              <div>
                <p className="font-semibold text-white mb-1">Trailer Unavailable</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {error}
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
                style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}
              >
                Close
              </button>
            </div>
          ) : (
            <div className="video-responsive">
              {trailerKey && (
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0&modestbranding=1`}
                  title="Movie Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}
        </div>

        {/* Hint */}
        <p
          className="text-center text-xs mt-3"
          style={{ color: 'var(--text-muted)' }}
        >
          Press Esc or click outside to close
        </p>
      </div>
    </div>
  )
}