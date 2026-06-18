'use client'
import { Suspense } from 'react'
import MasterplanClient from './MasterplanClient'

export default function MasterplanPage() {
  return (
    <Suspense fallback={
      <div className="w-screen h-screen bg-[var(--bella-espresso)] flex items-center justify-center">
        <div className="w-6 h-6 border border-[var(--bella-bronze)]/40 border-t-[var(--bella-bronze)] rounded-full animate-spin" />
      </div>
    }>
      <MasterplanClient />
    </Suspense>
  )
}
