import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/collection'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    if (!email || !password) {
      setErr('Fill in both fields')
      return
    }
    setBusy(true)
    setErr('')
    try {
      await login(email.trim(), password)
      nav(from, { replace: true })
    } catch (e) {
      setErr(e.message || 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth-card">
        <h1>Welcome back</h1>
        <p className="sub">Log in to open your shelf.</p>

        <form onSubmit={onSubmit} noValidate>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </label>

          {err && <div className="error">{err}</div>}

          <button type="submit" disabled={busy}>
            {busy ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="switch">
          No account yet? <Link to="/register">Sign up</Link>
        </p>

        <p className="hint">
          Try <code>demo@vinyl.local</code> / <code>demo123</code>
        </p>
      </div>
    </div>
  )
}
