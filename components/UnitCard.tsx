'use client'
import { motion } from 'framer-motion'

interface Unit {
  id: string
  block: string
  type: string
  bua_sqft: number
  status: string
}

interface Props {
  unit: Unit
  onClick: () => void
  t: Record<string, string>
}

const statusColors: Record<string, string> = {
  available: 'bg-[var(--bella-olive)]',
  reserved: 'bg-[var(--bella-amber)]',
  sold: 'bg-[var(--bella-sold)]',
}

export default function UnitCard({ unit, onClick, t }: Props) {
  const statusLabel = t[unit.status] || unit.status
  const isSold = unit.status === 'sold'

  return (
    <motion.button
      onClick={isSold ? undefined : onClick}
      whileHover={isSold ? {} : { scale: 1.02 }}
      whileTap={isSold ? {} : { scale: 0.98 }}
      className={`
        w-full text-left p-3 rounded border transition-colors
        border-[var(--bella-sand)]/20
        ${isSold ? 'opacity-50 cursor-default' : 'hover:border-[var(--bella-olive)] hover:bg-[var(--bella-olive)]/5 cursor-pointer'}
        bg-[var(--bella-espresso)]/40
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-[var(--bella-white)] font-[family-name:var(--font-cormorant)] text-base font-medium">
          {unit.id}
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full text-white font-[family-name:var(--font-inter)] tracking-wide ${statusColors[unit.status] || 'bg-gray-600'}`}>
          {statusLabel}
        </span>
      </div>
      <div className="text-[var(--bella-sand)] text-xs font-[family-name:var(--font-inter)]">
        3BR · G+1
      </div>
      {!isSold && (
        <div className="mt-2 text-[var(--bella-bronze)] text-xs flex items-center gap-1">
          <span>→</span>
        </div>
      )}
    </motion.button>
  )
}
