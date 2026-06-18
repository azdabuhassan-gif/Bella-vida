'use client'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/useLanguage'
import LanguageToggle from '@/components/LanguageToggle'
import MasterplanMap from '@/components/MasterplanMap'
import SideDrawer from '@/components/SideDrawer'
import UnitListView from '@/components/UnitListView'
import ProjectInfoStrip from '@/components/ProjectInfoStrip'
import Gallery from '@/components/Gallery'

export default function MasterplanClient() {
  const { lang, setLang, t, isRTL } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()
  const view = searchParams.get('view') || 'map'

  const [authenticated, setAuthenticated] = useState<boolean | null>(null)
  const [activeBlock, setActiveBlock] = useState<string | null>(null)
  const [drawerBlock, setDrawerBlock] = useState<string | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('bella_auth')
    if (!raw) { setAuthenticated(false); return }
    try {
      const { timestamp } = JSON.parse(raw)
      const expired = Date.now() - timestamp > 30 * 864e5
      if (expired) { localStorage.removeItem('bella_auth'); setAuthenticated(false) }
      else setAuthenticated(true)
    } catch { setAuthenticated(false) }
  }, [])

  useEffect(() => {
    if (authenticated === false) router.replace('/')
  }, [authenticated, router])

  const handleBlockClick = (block: string) => {
    setActiveBlock(block)
    setDrawerBlock(block)
  }

  const handleDrawerClose = () => {
    setDrawerBlock(null)
    setActiveBlock(null)
  }

  const handleListUnitClick = (block: string) => {
    setActiveBlock(block)
    setDrawerBlock(block)
  }

  if (authenticated === null) {
    return (
      <div className="w-screen h-screen bg-[var(--bella-espresso)] flex items-center justify-center">
        <div className="w-6 h-6 border border-[var(--bella-bronze)]/40 border-t-[var(--bella-bronze)] rounded-full animate-spin" />
      </div>
    )
  }

  const tRecord = t as unknown as Record<string, string>
  const stats = t.project_stats as unknown as Array<{ value: string; label: string }>
  const fontClass = isRTL ? 'font-[family-name:var(--font-arabic)]' : 'font-[family-name:var(--font-inter)]'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`min-h-screen bg-[var(--bella-espresso)] ${fontClass}`}
    >
      {/* Top navigation */}
      <header className="relative flex items-center justify-between px-6 py-5 border-b border-[var(--bella-sand)]/10 bg-[var(--bella-espresso)] sticky top-0 z-30">
        <div className="flex items-center gap-1 bg-[var(--bella-espresso)]/60 border border-[var(--bella-sand)]/20 rounded p-1">
          {[
            { key: 'map', label: tRecord.nav_map },
            { key: 'list', label: tRecord.nav_list },
          ].map(v => (
            <button
              key={v.key}
              onClick={() => router.push(`/masterplan${v.key === 'list' ? '?view=list' : ''}`)}
              className={`px-4 py-1.5 rounded text-xs tracking-widest transition-colors
                ${view === v.key
                  ? 'bg-[var(--bella-olive)] text-white'
                  : 'text-[var(--bella-sand)]/50 hover:text-[var(--bella-sand)]'
                }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        <img
          src="/images/logo.png"
          alt="Bella Vida"
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            width: '340px',
            height: 'auto',
            opacity: 0.92,
          }}
        />

        <LanguageToggle lang={lang} setLang={setLang} />
      </header>

      <AnimatePresence mode="wait">
        {view === 'map' ? (
          <motion.div
            key="map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col w-full"
          >
            <div className="px-8 py-5 text-center border-b border-[var(--bella-sand)]/10">
              <p className="text-[var(--bella-parchment)] font-[family-name:var(--font-cormorant)] text-2xl font-light tracking-wide leading-snug">
                A Life Beautifully Lived
              </p>
              <p className="text-[var(--bella-sand)]/50 text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mt-1.5">
                Curated townhouse living within an exclusive gated community
              </p>
            </div>
            <ProjectInfoStrip stats={stats} />

            {/* MASTERPLAN */}
            <div className="text-center pt-10 pb-5">
              <h2 className="text-[var(--bella-parchment)] font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-wide">
                Masterplan
              </h2>
            </div>
            <div className="flex justify-center px-10 pb-16">
              <div className="relative w-full border border-black/80 shadow-[0_0_0_1px_rgba(0,0,0,0.6),0_8px_40px_rgba(0,0,0,0.8)]" style={{ aspectRatio: '177.6/100' }}>
                <MasterplanMap
                  onBlockClick={handleBlockClick}
                  activeBlock={activeBlock}
                  t={tRecord}
                />
              </div>
            </div>

            <Gallery title="Gallery" />

            <LocationBlock />

          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <UnitListView onUnitClick={handleListUnitClick} t={tRecord} />
            <ProjectInfoStrip stats={stats} />
            <Gallery title={tRecord.gallery_title} />
            <LocationBlock />
          </motion.div>
        )}
      </AnimatePresence>

      <SideDrawer
        block={drawerBlock}
        onClose={handleDrawerClose}
        t={t as unknown as Record<string, string | string[]>}
        lang={lang}
        isRTL={isRTL}
      />
    </motion.div>
  )
}

function LocationBlock() {
  return (
    <section className="border-t border-[var(--bella-sand)]/10">
      <div className="text-center pt-10 pb-5">
        <h2 className="text-[var(--bella-parchment)] font-[family-name:var(--font-cormorant)] text-5xl font-light tracking-wide">
          Location
        </h2>
        <p className="text-[var(--bella-sand)]/40 text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] mt-2">
          Al Barsha South, Dubai
        </p>
      </div>

      <div className="px-10 pb-8 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-3 pb-3 mb-1">
          <span className="text-[var(--bella-sand)]/30 text-[10px] tracking-[0.2em] uppercase font-[family-name:var(--font-inter)]">Destination</span>
          <span className="text-[var(--bella-sand)]/30 text-[10px] tracking-[0.2em] uppercase font-[family-name:var(--font-inter)] text-center">Distance</span>
          <span className="text-[var(--bella-sand)]/30 text-[10px] tracking-[0.2em] uppercase font-[family-name:var(--font-inter)] text-right">Drive</span>
        </div>
        {[
          { place: 'Dubai Miracle Garden',              dist: '2–3 km',   time: '3–5 min' },
          { place: 'Dubai Butterfly Garden',            dist: '3 km',     time: '4–5 min' },
          { place: 'Global Village',                    dist: '10–12 km', time: '12–15 min' },
          { place: 'Dubai Hills Mall',                  dist: '8–9 km',   time: '10–12 min' },
          { place: 'Mall of the Emirates',              dist: '10–12 km', time: '12–15 min' },
          { place: 'Dubai Marina',                      dist: '16–18 km', time: '18–22 min' },
          { place: 'Palm Jumeirah',                     dist: '18–20 km', time: '20–25 min' },
          { place: 'Burj Al Arab',                      dist: '15–17 km', time: '18–20 min' },
          { place: 'Burj Khalifa',                      dist: '20–22 km', time: '20–25 min' },
          { place: 'Dubai Mall',                        dist: '20–22 km', time: '20–25 min' },
          { place: 'Dubai International Airport',       dist: '28–30 km', time: '25–30 min' },
          { place: 'Al Maktoum International Airport',  dist: '30–35 km', time: '25–30 min' },
        ].map(({ place, dist, time }) => (
          <div key={place} className="grid grid-cols-3 py-3.5 border-t border-[var(--bella-sand)]/10">
            <span className="text-[var(--bella-sand)]/70 text-sm font-[family-name:var(--font-inter)]">{place}</span>
            <span className="text-[var(--bella-sand)]/40 text-sm font-[family-name:var(--font-inter)] text-center">{dist}</span>
            <span className="text-[var(--bella-bronze)] text-sm font-[family-name:var(--font-inter)] text-right">{time}</span>
          </div>
        ))}
      </div>

      <div className="px-10 pb-16">
        <div
          className="w-full overflow-hidden border border-black/80 shadow-[0_0_0_1px_rgba(0,0,0,0.5),0_8px_40px_rgba(0,0,0,0.6)]"
          style={{ aspectRatio: '21/9' }}
        >
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=55.2258246%2C25.0671151%2C55.2458246%2C25.0771151&layer=mapnik&marker=25.0721151%2C55.2358246"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(30%) contrast(1.05) brightness(0.9)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bella Vida location"
          />
        </div>
      </div>
    </section>
  )
}

