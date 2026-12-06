import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const { pathname } = useLocation()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const acceptSession = useCallback((newUser) => { setUser(newUser); setLoading(false) }, [])
  const signOut = useCallback(async () => {
    try { await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }) }
    finally { setUser(null); setLoading(false) }
  }, [])

  useEffect(() => {
    if (pathname === '/login' || pathname === '/register') {
      setLoading(false)
      return
    }

    let active = true
    setLoading(true)
    fetch('/api/auth/me', { credentials: 'include' })
      .then(async (response) => response.ok ? (await response.json()).user : null)
      .catch(() => null)
      .then((currentUser) => {
        if (active) {
          setUser(currentUser)
          setLoading(false)
        }
      })

    return () => { active = false }
  }, [pathname])

  const value = useMemo(() => ({
    user,
    loading,
    acceptSession,
    signOut,
  }), [user, loading, acceptSession, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
