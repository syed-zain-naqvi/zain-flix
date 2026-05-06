import { createContext, useContext, useReducer, useEffect } from 'react'

/* ── Constants ─────────────────────────────────────── */
const STORAGE_KEY = 'zainflix_favorites'

/* ── Initial state ─────────────────────────────────── */
function loadInitial() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

/* ── Reducer ───────────────────────────────────────── */
function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.find((m) => m.id === action.payload.id)) return state
      return [action.payload, ...state]

    case 'REMOVE':
      return state.filter((m) => m.id !== action.payload)

    case 'CLEAR':
      return []

    default:
      return state
  }
}

/* ── Context ───────────────────────────────────────── */
const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(favoritesReducer, [], loadInitial)

  // Sync to localStorage whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // Storage quota exceeded or private browsing
    }
  }, [favorites])

  const addFavorite = (movie) => dispatch({ type: 'ADD', payload: movie })
  const removeFavorite = (id) => dispatch({ type: 'REMOVE', payload: id })
  const clearFavorites = () => dispatch({ type: 'CLEAR' })
  const isFavorite = (id) => favorites.some((m) => m.id === id)

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, clearFavorites, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

/* ── Hook ──────────────────────────────────────────── */
export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return ctx
}