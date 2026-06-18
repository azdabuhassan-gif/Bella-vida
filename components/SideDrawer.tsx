'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import unitsData from '@/data/units.json'
import statusOverrides from '@/data/status-overrides.json'
import UnitCard from './UnitCard'
import UnitDetail from './UnitDetail'

type StatusOverrides = Record<string, string>

interface Unit {
  id: string
  block: string
  type: string
  bua_sqft: number
  bua_sqm: number
  floors: string
  parking: number
  status: string
  price: null
  handover: string
  features: string[]
  floorplan_ground: string
  floorplan_first: string
}

interface Props {
  block: string | null
  onClose: () => void
  t: Record<string, string | string[]>
  lang: string
  isRTL: boolean
}

export default function SideDrawer({ block, onClose, t, lang, isRTL }: Props) {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    setSelectedUnit(null)
  }, [block])

  const overrides = statusOverrides as StatusOverrides
  const allUnits = (unitsData as Unit[]).map(u => ({
    ...u,
    status: overrides[u.id] || u.status,
  }))

  const blockUnits = block === 'K' ? [] : allUnits.filter(u => u.block === block)
  const isHealthClub = block === 'K'

  const availableCount = blockUnits.filter(u => u.status === 'available').length
  const totalCount = blockUnits.length

  const drawerVariants = isMobile
    ? {
        hidden: { y: '100%', opacity: 0 },
        visible: { y: 0, opacity: 1 },
        exit: { y: '100%', opacity: 0 },
      }
    : isRTL
    ? {
        hidden: { x: '-100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: '-100%', opacity: 0 },
      }
    : {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: '100%', opacity: 0 },
      }

  const positionClass = isMobile
    ? 'bottom-0 left-0 right-0 h-[90vh] rounded-t-2xl'
    : isRTL
    ? 'top-0 left-0 h-full w-[420px]'
    : 'top-0 right-0 h-full w-[420px]'

  return (
    <AnimatePresence>
      {block && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className={`fixed z-50 bg-[var(--bella-espresso)] border-[var(--bella-sand)]/10 flex flex-col overflow-hidden ${positionClass} ${isRTL ? 'border-r' : 'border-l'}`}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center text-[var(--bella-sand)]/60 hover:text-[var(--bella-white)] transition-colors"
            >
              ✕
            </button>

            <AnimatePresence mode="wait">
              {selectedUnit ? (
                <motion.div
                  key="detail"
                  initial={{ x: isRTL ? -40 : 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: isRTL ? -40 : 40, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  <UnitDetail
                    unit={selectedUnit}
                    onBack={() => setSelectedUnit(null)}
                    t={t}
                    lang={lang}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="block"
                  initial={{ x: isRTL ? 40 : -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: isRTL ? 40 : -40, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col h-full"
                >
                  {/* Block header */}
                  <div className="p-5 pb-4 border-b border-[var(--bella-sand)]/10">
                    <h2 className="text-[var(--bella-white)] font-[family-name:var(--font-cormorant)] text-3xl font-light">
                      {isHealthClub ? String(t.health_club_title) : `Block ${block}`}
                    </h2>
                    {!isHealthClub && (
                      <p className="text-[var(--bella-sand)]/50 text-xs mt-1 font-[family-name:var(--font-inter)]">
                        {totalCount} {String(t.units)} · {availableCount} {String(t.available)}
                      </p>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto p-5">
                    {isHealthClub ? (
                      /* Health Club content */
                      <div className="space-y-4">
                        <p className="text-[var(--bella-sand)]/70 text-sm leading-relaxed font-[family-name:var(--font-inter)]">
                          {String(t.health_club_desc)}
                        </p>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                          {(t.health_club_features as string[]).map((f: string) => (
                            <div
                              key={f}
                              className="flex items-center gap-2 p-3 rounded border border-[var(--bella-olive)]/30 bg-[var(--bella-olive)]/5"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-[var(--bella-olive)]" />
                              <span className="text-[var(--bella-parchment)] text-xs font-[family-name:var(--font-inter)]">{f}</span>
                            </div>
                          ))}
                        </div>
                        <a
                          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '971551683427'}?text=${encodeURIComponent("Hi, I'd like to learn more about the Health Club at Bella.")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 flex items-center justify-center gap-2 w-full py-3.5 rounded bg-[var(--bella-olive)] hover:bg-[var(--bella-olive)]/80 text-white text-sm tracking-widest uppercase font-[family-name:var(--font-inter)] transition-colors"
                        >
                          {String(t.whatsapp_health)}
                        </a>
                      </div>
                    ) : (
                      /* Unit grid */
                      <div className="grid grid-cols-2 gap-2">
                        {blockUnits.map(unit => (
                          <UnitCard
                            key={unit.id}
                            unit={unit}
                            onClick={() => setSelectedUnit(unit)}
                            t={t as Record<string, string>}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
