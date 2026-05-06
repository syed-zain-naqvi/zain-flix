import { ArrowUpDown } from 'lucide-react'

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'rating', label: 'Rating' },
  { value: 'release_date', label: 'Newest' },
  { value: 'title', label: 'Title A-Z' },
]

export default function SortBar({ sortKey, onSortChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
        <ArrowUpDown size={14} />
        Sort
      </span>

      <div className="flex gap-1">
        {SORT_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className="px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200"
            style={{
              background:
                sortKey === option.value
                  ? 'var(--accent)'
                  : 'var(--bg-elevated)',
              color: sortKey === option.value ? '#fff' : 'var(--text-secondary)',
              border: '1px solid',
              borderColor:
                sortKey === option.value
                  ? 'var(--accent)'
                  : 'var(--border-color)',
            }}
            aria-pressed={sortKey === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}