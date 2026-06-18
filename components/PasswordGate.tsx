'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/lib/useLanguage'
import LanguageToggle from './LanguageToggle'

export default function PasswordGate() {
  const { lang, setLang, t, isRTL } = useLanguage()
  const [password, setPassword] = useState('')
  const [shaking, setShaking] = useState(false)
  const [videoVisible, setVideoVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Preload video on desktop
  useEffect(() => {
    if (!isMobile && videoRef.current) {
      videoRef.current.load()
    }
  }, [isMobile])

  const handleMouseEnter = () => {
    if (isMobile || !videoRef.current) return
    videoRef.current.play().catch(() => {})
    setVideoVisible(true)
  }

  const handleMouseLeave = () => {
    setVideoVisible(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const { ok } = await res.json()
    if (ok) {
      localStorage.setItem('bella_auth', JSON.stringify({ timestamp: Date.now() }))
      router.push('/masterplan')
    } else {
      setShaking(true)
      setPassword('')
      setTimeout(() => setShaking(false), 500)
      inputRef.current?.focus()
    }
  }

  const fontClass = isRTL ? 'font-[family-name:var(--font-arabic)]' : 'font-[family-name:var(--font-inter)]'

  return (
    <div
      className="relative w-screen h-screen overflow-hidden select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Static hero image */}
      <Image
        src="/images/hero.png"
        alt="Bella"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Video layer — desktop only, crossfade on hover */}
      {!isMobile && (
        <motion.div
          className="absolute inset-0 z-20"
          animate={{ opacity: videoVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover object-center"
            loop
            muted
            playsInline
            preload="auto"
            src="/videos/hero.mp4"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      )}

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-end px-8 py-6">
        <LanguageToggle lang={lang} setLang={setLang} light />
      </div>

      {/* Center content */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center">
        {/* Password form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <div className={`${shaking ? 'shake' : ''}`}>
              <input
                ref={inputRef}
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder={t.enter_code}
                dir={isRTL ? 'rtl' : 'ltr'}
                className={`
                  w-64 bg-transparent border-0 border-b border-white/60
                  text-white placeholder-white/40 text-center text-sm tracking-widest
                  focus:outline-none focus:border-white/90 transition-colors pb-2
                  ${fontClass}
                `}
                autoFocus
              />
            </div>
          </form>

          <p
            className={`text-[10px] tracking-[0.3em] uppercase text-white/50 ${fontClass}`}
          >
            {t.private_preview}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
