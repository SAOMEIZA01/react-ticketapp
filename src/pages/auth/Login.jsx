import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { setSession } from '../../utils/storage'
import { showToast } from '../../utils/toast'

const exampleUser = { id: 1, name: 'Test User', email: 'test@example.com' }
const examplePassword = 'Password123!'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter your email and password.')
      return
    }

    // simple simulated auth
    if (email === exampleUser.email && password === examplePassword) {
      const session = {
        token: Math.random().toString(36).slice(2),
        user: exampleUser,
        expires: Date.now() + 1000 * 60 * 60 * 24
      }
      setSession(session)
      showToast('Login successful!', 'info')
      navigate('/dashboard')
    } else {
      setError('Invalid credentials. Try the example credentials provided in README.')
      showToast('Invalid credentials', 'error')
    }
  }

  return (
    <section aria-labelledby="login-title" className="auth-card">
      <h2 id="login-title">Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {error && <p role="alert" className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary">Login</button>
      </form>

      <p className="muted">Example: <strong>test@example.com</strong> / <strong>Password123!</strong></p>
    </section>
  )
}
