import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import useRecords from '../hooks/useRecords.js'
import RecordCard from '../components/RecordCard.jsx'
import './Collection.css'

export default function Collection() {
  const { user } = useAuth()
  const { records, loading, error } = useRecords(user?.id)

  const [q, setQ] = useState('')
  const [genre, setGenre] = useState('all')

  const genres = useMemo(() => {
    const set = new Set(records.map(r => r.genre).filter(Boolean))
    return ['all', ...Array.from(set).sort()]
  }, [records])

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return records.filter(r => {
      if (genre !== 'all' && r.genre !== genre) return false
      if (!needle) return true
      return (
        r.title.toLowerCase().includes(needle) ||
        r.artist.toLowerCase().includes(needle)
      )
    })
  }, [records, q, genre])

  return (
    <div className="collection">
      <header className="col-header">
        <div>
          <h1>My Shelf</h1>
          <p className="count">
            {loading ? 'Loading…' : `${records.length} record${records.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <Link to="/collection/new" className="add-btn">
          + Add record
        </Link>
      </header>

      {!loading && records.length > 0 && (
        <div className="filters">
          <input
            type="text"
            placeholder="Search title or artist…"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select value={genre} onChange={e => setGenre(e.target.value)}>
            {genres.map(g => (
              <option key={g} value={g}>
                {g === 'all' ? 'All genres' : g}
              </option>
            ))}
          </select>
        </div>
      )}

      {error && <div className="state-msg error-msg">{error}</div>}

      {!loading && records.length === 0 && (
        <div className="empty">
          <h2>Your shelf is empty.</h2>
          <p>Add your first record to get it started.</p>
          <Link to="/collection/new" className="add-btn">
            Add a record
          </Link>
        </div>
      )}

      {!loading && records.length > 0 && visible.length === 0 && (
        <div className="state-msg">No records match that search.</div>
      )}

      {visible.length > 0 && (
        <div className="shelf-grid">
          {visible.map(r => (
            <RecordCard key={r.id} record={r} />
          ))}
        </div>
      )}
    </div>
  )
}
