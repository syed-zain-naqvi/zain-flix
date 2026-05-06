import { useState, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { useDebounce } from '../hooks/useDebounce'
import { useEffect } from 'react'

export default function SearchBar({ onSearch, initialValue = '' }) {
  const [value, setValue] = useState(initialValue)
  const inputRef = useRef(null)
  const debouncedValue = useDebounce(value, 450)

  // Trigger parent callback when debounced value changes
  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue, onSearch])

  const handleClear = () => {
    setValue('')
    inputRef.current?.focus()
  }

  return (
    <div className="relative w-full max-w-lg">
      {/* Search icon */}
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
        <Search size={18} style={{ color: 'var(--text-muted)' }} />
      </span>

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search movies, shows..."
        className="pl-12 pr-10 h-11 w-full rounded bg-transparent border"
        aria-label="Search movies"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded
                     transition-colors hover:bg-white/10"
          aria-label="Clear search"
        >
          <X size={16} style={{ color: 'var(--text-muted)' }} />
        </button>
      )}
    </div>
  )
}