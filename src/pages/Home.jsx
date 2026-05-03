import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import './Home.css'

export default function Home() {
  const { user } = useAuth()
  const [recent, setRecent] = useState([])

  useEffect(() => {
    api
      .get('/records', { params: { _sort: 'dateAdded', _order: 'desc', _limit: 6 } })
      .then(res => setRecent(res.data))
      .catch(() => setRecent([]))
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>
            Keep your records
            <br />
            in one place.
          </h1>
          <p>
            A quiet corner for the ones you already own, the ones you're hunting
            down, and everything that spins at home. No social feed. No ads.
          </p>
          {user ? (
            <Link to="/collection" className="cta">
              Open my shelf
            </Link>
          ) : (
            <div className="cta-row">
              <Link to="/register" className="cta">
                Start a shelf
              </Link>
              <Link to="/login" className="cta-secondary">
                Log in
              </Link>
            </div>
          )}
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="disc">
            <div className="groove g1" />
            <div className="groove g2" />
            <div className="groove g3" />
            <div className="label" />
          </div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="recent">
          <h2>Latest additions</h2>
          <div className="grid">
            {recent.map(r => (
              <div key={r.id} className="mini">
                <img src={r.coverUrl} alt={r.title} />
                <div className="mini-text">
                  <strong>{r.title}</strong>
                  <span>{r.artist}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
