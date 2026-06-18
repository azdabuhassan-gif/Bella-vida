'use client'
import { Lang } from '@/lib/useLanguage'

interface Props {
  lang: Lang
  setLang: (l: Lang) => void
  light?: boolean
}

export default function LanguageToggle({ lang, setLang, light }: Props) {
  const color = light ? 'text-[var(--bella-white)]' : 'text-[var(--bella-parchment)]'
  return (
    <div className={`flex items-center gap-1 text-xs tracking-widest uppercase font-[family-name:var(--font-inter)] ${color}`}>
      <button
        onClick={() => setLang('en')}
        className={`transition-opacity ${lang === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        EN
      </button>
      <span className="opacity-30">|</span>
      <button
        onClick={() => setLang('ar')}
        className={`transition-opacity ${lang === 'ar' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      >
        AR
      </button>
    </div>
  )
}
