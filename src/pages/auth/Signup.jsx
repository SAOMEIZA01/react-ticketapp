import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { setSession } from '../../utils/storage'
import { showToast } from '../../utils/toast'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('All fields are required.')
      return
    }

    // simple signup simulation: auto-login
    const session = {
      token: Math.random().toString(36).slice(2),
      user: { id: Date.now(), name, email },
      expires: Date.now() + 1000 * 60 * 60 * 24
    }
    setSession(session)
    showToast('Account created and logged in!', 'info')
    navigate('/dashboard')
  }

  return (
    <section aria-labelledby="signup-title" className="auth-card">
      <h2 id="signup-title">Create account</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {error && <p role="alert" className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary">Sign up</button>
      </form>
    </section>
  )
}
