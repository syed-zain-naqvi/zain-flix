import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Film, Bookmark, Search, X } from 'lucide-react'
import { useFavorites } from '../context/FavoritesContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { favorites } = useFavorites()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { to: '/', label: 'Discover' },
    { to: '/watchlist', label: 'Watchlist' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'navbar-blur' : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            aria-label="ZainFlix Home"
          >
            <div
              className="w-8 h-8 rounded flex items-center justify-center"
              style={{ background: 'var(--accent)' }}
            >
              <span
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{
                  background: '#000',
                  color: 'red',
                  fontWeight: '800',
                  fontSize: '13px',
                  letterSpacing: '1px'
                }}
              >
                ZF
              </span>
              
            </div>
            <span
              className="font-display text-2xl tracking-widest"
              style={{ color: '#fff', letterSpacing: '0.08em' }}
            >
              ZAINFLIX
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" role="navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md"
                style={{
                  color: location.pathname === link.to
                    ? '#fff'
                    : 'var(--text-secondary)',
                }}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </Link>
            ))}

            {/* Watchlist badge */}
            <Link
              to="/watchlist"
              className="relative ml-2 p-2 rounded-lg transition-colors duration-200 hover:bg-white/10"
              aria-label={`Watchlist (${favorites.length} items)`}
            >
              <Bookmark size={20} style={{ color: 'var(--text-secondary)' }} />
              {favorites.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold
                             flex items-center justify-center text-white"
                  style={{ background: 'var(--accent)' }}
                >
                  {favorites.length > 99 ? '99+' : favorites.length}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors hover:bg-white/10"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen
              ? <X size={22} color="#fff" />
              : (
                <div className="flex flex-col gap-1.5">
                  <span className="block w-5 h-0.5 bg-white rounded" />
                  <span className="block w-5 h-0.5 bg-white rounded" />
                  <span className="block w-3.5 h-0.5 bg-white rounded" />
                </div>
              )
            }
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t py-4"
            style={{ borderColor: 'var(--border-color)' }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-3 px-2 py-3 rounded-lg text-sm font-medium
                           transition-colors hover:bg-white/5"
                style={{
                  color: location.pathname === link.to
                    ? '#fff'
                    : 'var(--text-secondary)',
                }}
              >
                {link.label === 'Watchlist' && (
                  <span className="relative">
                    <Bookmark size={16} />
                    {favorites.length > 0 && (
                      <span
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-xs
                                   flex items-center justify-center text-white font-bold"
                        style={{ background: 'var(--accent)', fontSize: '10px' }}
                      >
                        {favorites.length}
                      </span>
                    )}
                  </span>
                )}
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}