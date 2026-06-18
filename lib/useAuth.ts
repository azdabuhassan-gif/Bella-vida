'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AUTH_KEY = 'bella_auth'
const AUTH_EXPIRY_DAYS = 30

export function useAuth() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()

  useEffect(() => {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) { setAuthenticated(false); return }
    try {
      const { timestamp } = JSON.parse(raw)
      const expired = Date.now() - timestamp > AUTH_EXPIRY_DAYS * 864e5
      setAuthenticated(!expired)
      if (expired) localStorage.removeItem(AUTH_KEY)
    } catch {
      setAuthenticated(false)
    }
  }, [])

  const login = () => {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ timestamp: Date.now() }))
    setAuthenticated(true)
  }

  const requireAuth = () => {
    if (authenticated === false) router.replace('/')
  }

  return { authenticated, login, requireAuth }
}
