/**
 * Format a date string to a readable format
 */
export function formatDate(dateStr) {
  if (!dateStr) return 'Unknown'
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format release year only
 */
export function formatYear(dateStr) {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).getFullYear()
}

/**
 * Format runtime (minutes) to "Xh Ym"
 */
export function formatRuntime(minutes) {
  if (!minutes) return 'N/A'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

/**
 * Round a vote average to one decimal
 */
export function formatRating(vote) {
  if (!vote && vote !== 0) return 'N/A'
  return Number(vote).toFixed(1)
}

/**
 * Return CSS class name based on rating value
 */
export function getRatingClass(vote) {
  if (!vote) return 'rating-low'
  if (vote >= 7) return 'rating-high'
  if (vote >= 5) return 'rating-mid'
  return 'rating-low'
}

/**
 * Truncate a string to maxLen characters
 */
export function truncate(str, maxLen = 120) {
  if (!str) return ''
  return str.length > maxLen ? `${str.slice(0, maxLen)}...` : str
}

/**
 * Build a poster URL with fallback
 */
export function posterUrl(path, size = 'w500') {
  if (!path) return null
  return `https://image.tmdb.org/t/p/${size}${path}`
}

/**
 * Build a backdrop URL with fallback
 */
export function backdropUrl(path) {
  if (!path) return null
  return `https://image.tmdb.org/t/p/original${path}`
}

/**
 * Sort movies array by a given sort key
 */
export function sortMovies(movies, sortKey) {
  if (!movies || !movies.length) return []
  const arr = [...movies]
  switch (sortKey) {
    case 'rating':
      return arr.sort((a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0))
    case 'popularity':
      return arr.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    case 'release_date':
      return arr.sort(
        (a, b) =>
          new Date(b.release_date ?? 0) - new Date(a.release_date ?? 0)
      )
    case 'title':
      return arr.sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''))
    default:
      return arr
  }
}

/**
 * Format large numbers (e.g., budget/revenue) compactly
 */
export function formatMoney(amount) {
  if (!amount) return 'N/A'
  if (amount >= 1_000_000_000)
    return `$${(amount / 1_000_000_000).toFixed(1)}B`
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`
  return `$${amount.toLocaleString()}`
}
