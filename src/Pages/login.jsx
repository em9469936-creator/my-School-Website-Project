import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const Login = () => {
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const { acceptSession } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    const form = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.get('email'), password: form.get('password') }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to sign in.')
      acceptSession(result.user)
      navigate('/', { replace: true })
    } catch (error) {
      setMessage(error.message === 'Failed to fetch' ? 'Could not reach the school server. Start the app with npm run dev and try again.' : error.message)
    } finally { setBusy(false) }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-icon"><LockKeyhole size={22} /></div>
        <span className="eyebrow">ST MARTIN SCHOOL PORTAL</span>
        <h1>Welcome back</h1>
        <p className="login-lead">Sign in to your school account.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="username" placeholder="you@example.com" required />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
          <button type="submit" disabled={busy}>{busy ? 'Signing in…' : <>Sign in <ArrowRight size={16} /></>}</button>
        </form>
        {message && <p className="login-message" role="alert">{message}</p>}
        <div className="login-help"><span>New to the portal?</span><Link to="/register">Create an account <ArrowRight size={14} /></Link></div>
      </section>
    </main>
  )
}

export default Login
