'use client'
import { useRef, useEffect, useState, useCallback } from 'react'
import Image from 'next/image'

const IMAGES = [
  { src: '/images/13.png', alt: 'Arrival' },
  { src: '/images/4.png', alt: 'Exterior' },
  { src: '/images/3.png', alt: 'Exterior' },
  { src: '/images/5.png', alt: 'Community' },
  { src: '/images/2.png', alt: 'Exterior' },
  { src: '/images/14.png', alt: 'Community' },
  { src: '/images/16.png', alt: 'Landscaping' },
  { src: '/images/12.png', alt: 'Balcony View' },
  { src: '/images/15.png', alt: 'Balcony View' },
  { src: '/images/7.png', alt: 'Garden' },
  { src: '/images/1.png', alt: 'Living & Dining' },
  { src: '/images/6.png', alt: 'Wardrobe' },
  { src: '/images/17.png', alt: 'Walk-in Wardrobe' },
  { src: '/images/8.png', alt: 'Bathroom' },
  { src: '/images/10.png', alt: 'Bathroom' },
  { src: '/images/11.png', alt: 'Bathroom' },
  { src: '/images/9.png', alt: 'Bathroom' },
]

interface Props { title?: string }

export default function Gallery({ title }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)

  const scrollToIndex = useCallback((i: number) => {
    const card = cardRefs.current[i]
    const container = containerRef.current
    if (!card || !container) return
    const cardLeft = card.offsetLeft
    const cardWidth = card.offsetWidth
    const containerWidth = container.offsetWidth
    container.scrollTo({ left: cardLeft - (containerWidth - cardWidth) / 2, behavior: 'smooth' })
    setActive(i)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const handleScroll = () => {
      const center = container.scrollLeft + container.offsetWidth / 2
      let closest = 0
      let closestDist = Infinity
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        const cardCenter = card.offsetLeft + card.offsetWidth / 2
        const dist = Math.abs(cardCenter - center)
        if (dist < closestDist) { closestDist = dist; closest = i }
      })
      setActive(closest)
    }
    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  // Close lightbox on Escape
  useEffect(() => {
    if (lightbox === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox(i => i !== null ? Math.min(IMAGES.length - 1, i + 1) : null)
      if (e.key === 'ArrowLeft') setLightbox(i => i !== null ? Math.max(0, i - 1) : null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox])

  return (
    <>
      <section className="bg-[var(--bella-espresso)] border-t border-[var(--bella-sand)]/10">
        <div className="text-center pt-10 pb-5">
          <h2 className="text-[var(--bella-parchment)] font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-wide">
            {title || 'Gallery'}
          </h2>
        </div>

        <div
          ref={containerRef}
          className="overflow-x-auto pb-6 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none' }}
        >
          <div className="flex gap-3 px-10">
            {IMAGES.map((img, i) => (
              <div
                key={i}
                ref={el => { cardRefs.current[i] = el }}
                className="relative flex-shrink-0 overflow-hidden cursor-zoom-in"
                style={{
                  width: 'clamp(280px, 55vw, 720px)',
                  aspectRatio: '4/3',
                  border: '1px solid rgba(0,0,0,0.7)',
                  boxShadow: '0 0 0 1px rgba(0,0,0,0.5), 0 8px_32px rgba(0,0,0,0.6)',
                }}
                onClick={() => setLightbox(i)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="55vw"
                />
                <div className="absolute bottom-0 left-0 right-0 px-5 py-3 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white/70 text-[10px] tracking-[0.25em] uppercase font-[family-name:var(--font-inter)]">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center gap-6 pb-10">
          <button
            onClick={() => scrollToIndex(Math.max(0, active - 1))}
            disabled={active === 0}
            className="w-10 h-10 flex items-center justify-center border border-[var(--bella-sand)]/30 text-[var(--bella-sand)]/60 hover:border-[var(--bella-bronze)] hover:text-[var(--bella-bronze)] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span className="text-[var(--bella-sand)]/40 text-xs tracking-widest font-[family-name:var(--font-inter)]">
            {active + 1} / {IMAGES.length}
          </span>
          <button
            onClick={() => scrollToIndex(Math.min(IMAGES.length - 1, active + 1))}
            disabled={active === IMAGES.length - 1}
            className="w-10 h-10 flex items-center justify-center border border-[var(--bella-sand)]/30 text-[var(--bella-sand)]/60 hover:border-[var(--bella-bronze)] hover:text-[var(--bella-bronze)] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full h-full flex items-center justify-center p-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative w-full h-full max-w-6xl max-h-[85vh]">
              <Image
                src={IMAGES[lightbox].src}
                alt={IMAGES[lightbox].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white/60 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            {/* Prev */}
            <button
              onClick={() => setLightbox(i => i !== null ? Math.max(0, i - 1) : null)}
              disabled={lightbox === 0}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white/60 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Next */}
            <button
              onClick={() => setLightbox(i => i !== null ? Math.min(IMAGES.length - 1, i + 1) : null)}
              disabled={lightbox === IMAGES.length - 1}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border border-white/20 text-white/60 hover:text-white hover:border-white/60 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest font-[family-name:var(--font-inter)]">
              {lightbox + 1} / {IMAGES.length}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
