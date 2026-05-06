import { AlertTriangle, RefreshCw } from 'lucide-react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-xl"
      style={{
        background: 'rgba(229, 9, 20, 0.06)',
        border: '1px solid rgba(229, 9, 20, 0.18)',
      }}
      role="alert"
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
        style={{ background: 'rgba(229, 9, 20, 0.12)' }}
      >
        <AlertTriangle size={26} style={{ color: 'var(--accent)' }} />
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        Something went wrong
      </h3>

      <p
        className="text-sm max-w-sm mb-6 leading-relaxed"
        style={{ color: 'var(--text-secondary)' }}
      >
        {message || 'Failed to load content. Please check your connection and try again.'}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm
                     transition-all duration-200 hover:brightness-110 active:scale-95"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          <RefreshCw size={15} />
          Try Again
        </button>
      )}
    </div>
  )
}