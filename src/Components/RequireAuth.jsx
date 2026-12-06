import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const RequireAuth = () => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <main className="auth-checking" role="status">Checking your sign-in…</main>
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

export default RequireAuth
