import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, UserRoundPlus } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

const Register = () => {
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
      const response = await fetch('/api/auth/register', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: form.get('name'), email: form.get('email'), password: form.get('password') }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to create an account.')
      acceptSession(result.user)
      navigate('/', { replace: true })
    } catch (error) {
      setMessage(error.message === 'Failed to fetch' ? 'Could not reach the school server. Start the app with npm run dev and try again.' : error.message)
    } finally { setBusy(false) }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-icon"><UserRoundPlus size={22} /></div>
        <span className="eyebrow">ST MARTIN SCHOOL PORTAL</span>
        <h1>Create an account</h1>
        <p className="login-lead">Register to securely save your NEMIS information.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={120} placeholder="Your full name" required />
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          <label htmlFor="register-password">Create a password</label>
          <input id="register-password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} placeholder="At least 8 characters" required />
          <button type="submit" disabled={busy}>{busy ? 'Creating account…' : <>Create account <ArrowRight size={16} /></>}</button>
        </form>
        {message && <p className="login-message" role="alert">{message}</p>}
        <div className="login-help"><span>Already have an account?</span><Link to="/login">Sign in <ArrowRight size={14} /></Link></div>
      </section>
    </main>
  )
}

export default Register
