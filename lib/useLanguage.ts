'use client'
import { useState, useEffect } from 'react'
import translations from '@/data/translations.json'

export type Lang = 'en' | 'ar'

export function useLanguage() {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const stored = localStorage.getItem('bella_lang') as Lang | null
    if (stored === 'ar' || stored === 'en') setLangState(stored)
  }, [])

  const setLang = (l: Lang) => {
    localStorage.setItem('bella_lang', l)
    setLangState(l)
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = l
  }

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  const t = translations[lang] as typeof translations['en']
  return { lang, setLang, t, isRTL: lang === 'ar' }
}
