import { useState, useEffect } from 'react'
import { Play, Info, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getTrending } from '../services/tmdb'
import { backdropUrl, formatYear, formatRating } from '../utils/helpers'

const ROTATE_INTERVAL = 8000

export default function HeroSection({ onPlayTrailer }) {
  const [featured, setFeatured] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    getTrending('week', 1)
      .then((data) => {
        // Pick top 5 movies that have backdrop images
        const top = (data.results ?? [])
          .filter((m) => m.backdrop_path)
          .slice(0, 5)
        setFeatured(top)
      })
      .catch(() => {})
  }, [])

  // Auto-rotate
  useEffect(() => {
    if (featured.length < 2) return
    const timer = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % featured.length)
    }, ROTATE_INTERVAL)
    return () => clearInterval(timer)
  }, [featured.length])

  const movie = featured[currentIndex]
  if (!movie) return <div className="h-72 md:h-[500px]" />

  const backdrop = backdropUrl(movie.backdrop_path)

  return (
    <section className="relative w-full h-72 md:h-[520px] lg:h-[580px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        key={movie.id}
      >
        <img
          src={backdrop}
          alt={movie.title}
          className="w-full h-full object-cover object-top"
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0 hero-gradient" />
        {/* Left vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, rgba(15,15,15,0.9) 0%, rgba(15,15,15,0.3) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div
        className="absolute bottom-8 left-0 right-0 px-4 md:px-8 lg:px-12
                   max-w-2xl animate-slide-up"
      >
        {/* Tag */}
        <span
          className="inline-block px-3 py-1 text-xs font-semibold tracking-widest
                     rounded-sm mb-3 font-display"
          style={{ background: 'var(--accent)', color: '#fff', letterSpacing: '0.15em' }}
        >
          TRENDING
        </span>

        {/* Title */}
        <h1
          className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-3"
          style={{ letterSpacing: '0.02em' }}
        >
          {movie.title}
        </h1>

        {/* Meta row */}
        <div className="flex items-center gap-4 mb-4">
          <span className="flex items-center gap-1 text-sm" style={{ color: '#f59e0b' }}>
            <Star size={14} fill="#f59e0b" />
            {formatRating(movie.vote_average)}
          </span>
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {formatYear(movie.release_date)}
          </span>
          {movie.vote_count > 0 && (
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {(movie.vote_count / 1000).toFixed(1)}K reviews
            </span>
          )}
        </div>

        {/* Overview */}
        <p
          className="text-sm md:text-base leading-relaxed line-clamp-2 mb-6 max-w-xl"
          style={{ color: 'var(--text-secondary)' }}
        >
          {movie.overview}
        </p>

        {/* CTA buttons */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => onPlayTrailer(movie.id)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm
                       transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            <Play size={16} fill="#fff" />
            Watch Trailer
          </button>

          <Link
            to={`/movie/${movie.id}`}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm
                       transition-all duration-200 hover:bg-white/15 active:scale-95"
            style={{
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            <Info size={16} />
            More Info
          </Link>
        </div>
      </div>

      {/* Dot indicators */}
      {featured.length > 1 && (
        <div className="absolute bottom-4 right-6 flex gap-1.5">
          {featured.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === currentIndex ? '20px' : '6px',
                height: '6px',
                background:
                  i === currentIndex ? 'var(--accent)' : 'rgba(255,255,255,0.3)',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}