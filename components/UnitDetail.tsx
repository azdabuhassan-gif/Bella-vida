'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface Unit {
  id: string
  block: string
  type: string
  bua_sqft: number
  bua_sqm: number
  floors: string
  parking: number
  status: string
  handover: string
  features: string[]
  floorplan_ground: string
  floorplan_first: string
}

interface Props {
  unit: Unit
  onBack: () => void
  t: Record<string, string | string[]>
  lang: string
}

const statusColors: Record<string, string> = {
  available: 'bg-[var(--bella-olive)]',
  reserved: 'bg-[var(--bella-amber)]',
  sold: 'bg-[var(--bella-sold)]',
}

export default function UnitDetail({ unit, onBack, t, lang }: Props) {
  const [floor, setFloor] = useState<'ground' | 'first'>('ground')
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP || '971551683427'
  const waText = encodeURIComponent(`Hi, I'm interested in ${unit.id} at Bella.`)
  const waLink = `https://wa.me/${waNumber}?text=${waText}`

  const isAr = lang === 'ar'
  const featuresArr = (isAr
    ? (t.features_list as string[])
    : (t.features_list as string[])) || unit.features

  const Spec = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-start py-2.5 border-b border-[var(--bella-sand)]/10">
      <span className="text-[var(--bella-sand)]/60 text-xs tracking-wide font-[family-name:var(--font-inter)]">{label}</span>
      <span className="text-[var(--bella-parchment)] text-xs font-[family-name:var(--font-inter)] text-right max-w-[55%]">{value}</span>
    </div>
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 pb-4 border-b border-[var(--bella-sand)]/10">
        <button
          onClick={onBack}
          className="text-[var(--bella-bronze)] hover:text-[var(--bella-parchment)] transition-colors text-lg leading-none"
        >
          ←
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-[var(--bella-white)] font-[family-name:var(--font-cormorant)] text-2xl font-light">
              {unit.id}
            </h2>
            <span className={`text-[10px] px-2 py-0.5 rounded-full text-white font-[family-name:var(--font-inter)] tracking-wide ${statusColors[unit.status] || 'bg-gray-600'}`}>
              {String(t[unit.status] || unit.status)}
            </span>
          </div>
          <p className="text-[var(--bella-sand)]/50 text-xs mt-0.5 font-[family-name:var(--font-inter)]">
            Block {unit.block}
          </p>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Floor plan */}
        <div className="p-5">
          {/* Floor toggle */}
          <div className="flex gap-1 mb-4 bg-[var(--bella-espresso)]/60 rounded p-1">
            {(['ground', 'first'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFloor(f)}
                className={`flex-1 py-1.5 text-xs rounded transition-colors font-[family-name:var(--font-inter)] tracking-wide
                  ${floor === f
                    ? 'bg-[var(--bella-olive)] text-white'
                    : 'text-[var(--bella-sand)]/60 hover:text-[var(--bella-sand)]'
                  }`}
              >
                {f === 'ground' ? String(t.ground_floor) : String(t.first_floor)}
              </button>
            ))}
          </div>

          {/* Floor plan image */}
          <div className="relative w-full aspect-[4/3] bg-[var(--bella-sand)]/10 rounded overflow-hidden">
            <Image
              src={floor === 'ground' ? unit.floorplan_ground : unit.floorplan_first}
              alt={`${unit.id} ${floor} floor plan`}
              fill
              className="object-contain p-2"
              sizes="420px"
            />
          </div>
        </div>

        {/* Specs */}
        <div className="px-5 pb-4">
          <Spec label={String(t.type)} value={String(t.type_label)} />
          <Spec label={String(t.bua)} value={`${unit.bua_sqft.toLocaleString()} sqft / ${unit.bua_sqm} sqm`} />
          <Spec label={String(t.floors)} value={String(t.floors_label)} />
          <Spec label={String(t.parking)} value={String(t.parking_value)} />
          <Spec label={String(t.handover)} value={unit.handover} />
          <div className="py-2.5 border-b border-[var(--bella-sand)]/10">
            <div className="text-[var(--bella-sand)]/60 text-xs tracking-wide mb-2 font-[family-name:var(--font-inter)]">{String(t.features)}</div>
            <div className="flex flex-wrap gap-1.5">
              {featuresArr.map((f: string) => (
                <span key={f} className="text-[10px] px-2 py-0.5 rounded border border-[var(--bella-bronze)]/40 text-[var(--bella-bronze)] font-[family-name:var(--font-inter)]">
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="py-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[var(--bella-sand)]/60 text-xs tracking-wide font-[family-name:var(--font-inter)]">{String(t.price)}</span>
              <span className="text-[var(--bella-amber)] text-xs font-[family-name:var(--font-inter)]">{String(t.price_value)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="p-5 border-t border-[var(--bella-sand)]/10">
        {unit.status === 'sold' ? (
          <div className="text-center text-[var(--bella-sand)]/40 text-sm font-[family-name:var(--font-inter)]">
            {String(t.sold)}
          </div>
        ) : (
          <motion.a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              flex items-center justify-center gap-2 w-full py-3.5 rounded
              font-[family-name:var(--font-inter)] text-sm tracking-widest uppercase text-white
              transition-colors
              ${unit.status === 'reserved'
                ? 'bg-[var(--bella-amber)] hover:bg-[var(--bella-amber)]/80'
                : 'bg-[var(--bella-olive)] hover:bg-[var(--bella-olive)]/80'
              }
            `}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            {unit.status === 'reserved' ? String(t.register_interest) : String(t.whatsapp_cta)}
          </motion.a>
        )}
      </div>
    </div>
  )
}
