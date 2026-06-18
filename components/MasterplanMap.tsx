'use client'
import Image from 'next/image'
import hotspots from '@/data/hotspots.json'
import unitsData from '@/data/units.json'
import statusOverrides from '@/data/status-overrides.json'
import MiniMap from './MiniMap'

type StatusOverrides = Record<string, string>
interface Unit { id: string; block: string; status: string }

interface Props {
  onBlockClick: (block: string) => void
  activeBlock: string | null
  t: Record<string, string>
}

export default function MasterplanMap({ onBlockClick, activeBlock, t }: Props) {
  const overrides = statusOverrides as StatusOverrides
  const allUnits = (unitsData as Unit[]).map(u => ({
    ...u,
    status: overrides[u.id] || u.status,
  }))

  const getBlockAvailability = (block: string) => {
    const units = allUnits.filter(u => u.block === block)
    const available = units.filter(u => u.status === 'available').length
    const total = units.length
    return { available, total }
  }

  return (
    <div className="relative w-full h-full">
        <Image
          src="/images/masterplan-v2.png"
          alt="Bella Masterplan"
          fill
          priority
          className="object-fill"
          sizes="100vw"
        />

        {/* SVG overlay — invisible click targets only, no visual hotspots */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 177.6 100"
          preserveAspectRatio="xMidYMid meet"
        >
          {hotspots.map(h => {
            const isActive = activeBlock === h.block
            return (
              <circle
                key={h.block}
                cx={h.cx}
                cy={h.cy}
                r={10}
                fill="transparent"
                stroke="none"
                className="cursor-pointer"
                onClick={() => onBlockClick(h.block)}
              />
            )
          })}
        </svg>

    </div>
  )
}
