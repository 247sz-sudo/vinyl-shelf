import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import './RecordDetail.css'

export default function RecordDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const nav = useNavigate()

  const [record, setRecord] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    let ignore = false
    api
      .get(`/records/${id}`)
      .then(res => {
        if (ignore) return
        if (String(res.data.userId) !== String(user.id)) {
          setErr('That record is not on your shelf.')
        } else {
          setRecord(res.data)
        }
      })
      .catch(() => !ignore && setErr('Record not found.'))
      .finally(() => !ignore && setLoading(false))
    return () => {
      ignore = true
    }
  }, [id, user.id])

  async function handleDelete() {
    if (!window.confirm('Remove this record from your shelf?')) return
    try {
      await api.delete(`/records/${id}`)
      nav('/collection')
    } catch {
      setErr('Could not delete. Try again.')
    }
  }

  if (loading) return <div className="detail-msg">Loading…</div>
  if (err) {
    return (
      <div className="detail-msg">
        <p>{err}</p>
        <Link to="/collection">Back to shelf</Link>
      </div>
    )
  }
  if (!record) return null

  return (
    <article className="detail">
      <Link to="/collection" className="back">
        ← Back to shelf
      </Link>

      <div className="detail-grid">
        <div className="detail-cover">
          {record.coverUrl ? (
            <img src={record.coverUrl} alt={record.title} />
          ) : (
            <div className="detail-cover-fallback">{record.title[0]}</div>
          )}
        </div>

        <div className="detail-body">
          <h1>{record.title}</h1>
          <p className="artist">{record.artist}</p>

          <div className="facts">
            <div>
              <span className="label">Year</span>
              <span>{record.year || '—'}</span>
            </div>
            <div>
              <span className="label">Genre</span>
              <span>{record.genre || '—'}</span>
            </div>
            <div>
              <span className="label">Rating</span>
              <span className="stars">
                {'★'.repeat(record.rating || 0)}
                {'☆'.repeat(5 - (record.rating || 0))}
              </span>
            </div>
            <div>
              <span className="label">Added</span>
              <span>{record.dateAdded || '—'}</span>
            </div>
          </div>

          {record.notes && (
            <div className="notes">
              <h3>Notes</h3>
              <p>{record.notes}</p>
            </div>
          )}

          <div className="actions">
            <Link to={`/collection/${record.id}/edit`} className="btn-edit">
              Edit
            </Link>
            <button onClick={handleDelete} className="btn-delete">
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
