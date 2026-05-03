import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './Auth.css'

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm: ''
  })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  function update(key) {
    return e => setForm(f => ({ ...f, [key]: e.target.value }))
  }

  function validate() {
    if (!form.username.trim()) return 'Pick a username'
    if (form.username.trim().length < 3) return 'Username is a bit short'
    if (!form.email.includes('@')) return 'That email looks off'
    if (form.password.length < 6) return 'Password needs 6+ characters'
    if (form.password !== form.confirm) return 'Passwords do not match'
    return null
  }

  async function onSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (v) {
      setErr(v)
      return
    }
    setBusy(true)
    setErr('')
    try {
      await register(form.username.trim(), form.email.trim(), form.password)
      nav('/collection', { replace: true })
    } catch (e) {
      setErr(e.message || 'Registration failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth-card">
        <h1>Start a shelf</h1>
        <p className="sub">Takes about ten seconds.</p>

        <form onSubmit={onSubmit} noValidate>
          <label>
            Username
            <input
              value={form.username}
              onChange={update('username')}
              placeholder="crate_digger"
              autoComplete="username"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={update('password')}
              placeholder="at least 6 characters"
              autoComplete="new-password"
            />
          </label>
          <label>
            Confirm password
            <input
              type="password"
              value={form.confirm}
              onChange={update('confirm')}
              autoComplete="new-password"
            />
          </label>

          {err && <div className="error">{err}</div>}

          <button type="submit" disabled={busy}>
            {busy ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <p className="switch">
          Already have one? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}
