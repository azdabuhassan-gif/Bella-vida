'use client'
import hotspots from '@/data/hotspots.json'

interface Props {
  activeBlock: string | null
}

const blockColors: Record<string, string> = {
  A: '#4A6741', B: '#4A6741', C: '#4A6741', D: '#4A6741',
  E: '#4A6741', F: '#4A6741', G: '#4A6741', H: '#4A6741',
  J: '#4A6741', K: '#8B7355',
}

export default function MiniMap({ activeBlock }: Props) {
  return (
    <div className="w-[200px] h-[160px] bg-[var(--bella-espresso)]/90 border border-[var(--bella-sand)]/20 rounded overflow-hidden relative">
      <svg viewBox="0 0 177.6 100" className="w-full h-full">
        {hotspots.map(h => (
          <g key={h.block}>
            <circle
              cx={h.cx}
              cy={h.cy}
              r={8}
              fill={activeBlock === h.block ? (blockColors[h.block] || '#4A6741') : 'transparent'}
              stroke={blockColors[h.block] || '#4A6741'}
              strokeWidth="0.8"
              opacity={activeBlock === h.block ? 0.9 : 0.4}
            />
            <text
              x={h.cx}
              y={h.cy + 1.5}
              textAnchor="middle"
              fontSize="5"
              fill={activeBlock === h.block ? 'white' : '#DDD5C4'}
              opacity={0.8}
              fontFamily="sans-serif"
            >
              {h.block}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
