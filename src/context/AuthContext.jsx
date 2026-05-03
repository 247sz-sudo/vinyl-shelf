import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/client.js'

const AuthContext = createContext(null)

const STORAGE_KEY = 'vs_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // rehydrate from local storage on first load
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        setUser(JSON.parse(raw))
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoading(false)
  }, [])

  async function login(email, password) {
    const res = await api.get('/users', { params: { email } })
    const found = res.data[0]
    if (!found || found.password !== password) {
      throw new Error('Wrong email or password')
    }
    const safe = { id: found.id, username: found.username, email: found.email }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
    setUser(safe)
    return safe
  }

  async function register(username, email, password) {
    const check = await api.get('/users', { params: { email } })
    if (check.data.length > 0) {
      throw new Error('That email is already registered')
    }
    const res = await api.post('/users', { username, email, password })
    const safe = { id: res.data.id, username: res.data.username, email: res.data.email }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe))
    setUser(safe)
    return safe
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  const value = { user, loading, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
