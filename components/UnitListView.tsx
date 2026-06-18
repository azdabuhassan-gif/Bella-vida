'use client'
import { useState, useMemo } from 'react'
import unitsData from '@/data/units.json'
import statusOverrides from '@/data/status-overrides.json'

type StatusOverrides = Record<string, string>
interface Unit {
  id: string; block: string; type: string; bua_sqft: number;
  bua_sqm: number; floors: string; parking: number; status: string;
  price: null; handover: string; features: string[];
  floorplan_ground: string; floorplan_first: string;
}

interface Props {
  onUnitClick: (block: string, unitId: string) => void
  t: Record<string, string>
}

const statusColors: Record<string, string> = {
  available: 'text-[var(--bella-olive)]',
  reserved: 'text-[var(--bella-amber)]',
  sold: 'text-[var(--bella-sold)]',
}

export default function UnitListView({ onUnitClick, t }: Props) {
  const [sortKey, setSortKey] = useState<'id' | 'block' | 'status'>('id')
  const [sortDir, setSortDir] = useState<1 | -1>(1)
  const [filter, setFilter] = useState<string>('all')

  const overrides = statusOverrides as StatusOverrides
  const allUnits = (unitsData as Unit[]).map(u => ({
    ...u,
    status: overrides[u.id] || u.status,
  }))

  const filtered = useMemo(() => {
    let list = filter === 'all' ? allUnits : allUnits.filter(u => u.status === filter)
    list = [...list].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey]
      return String(av).localeCompare(String(bv)) * sortDir
    })
    return list
  }, [filter, sortKey, sortDir, allUnits])

  const toggleSort = (key: 'id' | 'block' | 'status') => {
    if (sortKey === key) setSortDir(d => (d === 1 ? -1 : 1))
    else { setSortKey(key); setSortDir(1) }
  }

  const SortIcon = ({ k }: { k: string }) =>
    sortKey === k ? <span className="ml-1 text-[var(--bella-olive)]">{sortDir === 1 ? '↑' : '↓'}</span> : null

  return (
    <div className="flex flex-col h-full">
      {/* Filter tabs */}
      <div className="flex gap-1 px-6 py-3 border-b border-[var(--bella-sand)]/10">
        {['all', 'available', 'reserved', 'sold'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-xs tracking-wide font-[family-name:var(--font-inter)] transition-colors capitalize
              ${filter === f
                ? 'bg-[var(--bella-olive)] text-white'
                : 'text-[var(--bella-sand)]/50 hover:text-[var(--bella-sand)]'
              }`}
          >
            {t[`filter_${f}`] || f}
          </button>
        ))}
        <span className="ml-auto text-[var(--bella-sand)]/40 text-xs self-center font-[family-name:var(--font-inter)]">
          {filtered.length} / {allUnits.length}
        </span>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left">
          <thead className="sticky top-0 bg-[var(--bella-espresso)] z-10">
            <tr className="border-b border-[var(--bella-sand)]/10">
              {[
                { key: 'id', label: t.unit || 'Unit' },
                { key: 'block', label: t.sort_block || 'Block' },
                { key: null, label: t.bua || 'BUA' },
                { key: 'status', label: t.sort_status || 'Status' },
                { key: null, label: t.action || 'Action' },
              ].map((col, i) => (
                <th
                  key={i}
                  onClick={col.key ? () => toggleSort(col.key as 'id' | 'block' | 'status') : undefined}
                  className={`px-4 py-3 text-[10px] tracking-widest uppercase text-[var(--bella-sand)]/40 font-[family-name:var(--font-inter)]
                    ${col.key ? 'cursor-pointer hover:text-[var(--bella-sand)]' : ''}`}
                >
                  {col.label}
                  {col.key && <SortIcon k={col.key} />}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((unit, i) => (
              <tr
                key={unit.id}
                className={`border-b border-[var(--bella-sand)]/5 hover:bg-[var(--bella-sand)]/5 transition-colors
                  ${i % 2 === 0 ? '' : 'bg-[var(--bella-espresso)]/40'}`}
              >
                <td className="px-4 py-3 text-[var(--bella-white)] font-[family-name:var(--font-cormorant)] text-sm">
                  {unit.id}
                </td>
                <td className="px-4 py-3 text-[var(--bella-sand)]/70 text-xs font-[family-name:var(--font-inter)]">
                  {unit.block}
                </td>
                <td className="px-4 py-3 text-[var(--bella-sand)]/70 text-xs font-[family-name:var(--font-inter)]">
                  {unit.bua_sqft.toLocaleString()} sqft
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs capitalize font-[family-name:var(--font-inter)] ${statusColors[unit.status] || 'text-gray-400'}`}>
                    {t[unit.status] || unit.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {unit.status !== 'sold' && (
                    <button
                      onClick={() => onUnitClick(unit.block, unit.id)}
                      className="text-[var(--bella-bronze)] hover:text-[var(--bella-amber)] text-xs underline underline-offset-2 font-[family-name:var(--font-inter)] transition-colors"
                    >
                      {t.view_details}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
