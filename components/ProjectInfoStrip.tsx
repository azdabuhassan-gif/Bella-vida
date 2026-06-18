'use client'

interface Stat { value: string; label: string }
interface Props { stats: Stat[] }

const icons = ['🏠', '🛏', '🏢', '📐', '📅', '🔒', '💪', '🌳']

export default function ProjectInfoStrip({ stats }: Props) {
  return (
    <div className="w-full border-t border-b border-[var(--bella-sand)]/10 bg-[var(--bella-espresso)]">
      <div className="overflow-x-auto">
        <div className="flex min-w-max px-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center px-8 py-5 border-r border-[var(--bella-sand)]/10 last:border-r-0 gap-1 min-w-[100px]"
            >
              <span className="text-[var(--bella-white)] font-[family-name:var(--font-cormorant)] text-2xl font-light leading-none">
                {stat.value}
              </span>
              <span className="text-[var(--bella-sand)]/50 text-[10px] tracking-widest uppercase font-[family-name:var(--font-inter)] text-center whitespace-nowrap">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
