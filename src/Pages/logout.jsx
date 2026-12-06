import React, { useEffect } from 'react'
import { useAuth } from '../auth/AuthContext'

const Logout = () => {
  const { signOut } = useAuth()
  useEffect(() => {
    signOut()
  }, [signOut])
  return <main className="auth-checking" role="status">Signing out…</main>
}

export default Logout
