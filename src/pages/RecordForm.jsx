import { useState } from 'react'
import './RecordForm.css'

const GENRES = [
  'Rock', 'Jazz', 'Pop', 'Classical', 'Electronic',
  'Hip-Hop', 'R&B', 'Soul', 'Folk', 'Alternative',
  'Metal', 'Blues', 'Country', 'Other'
]

const empty = {
  title: '',
  artist: '',
  year: '',
  genre: 'Rock',
  coverUrl: '',
  rating: 3,
  notes: ''
}

export default function RecordForm({ initial, onSubmit, submitLabel, onCancel }) {
  const [form, setForm] = useState(() => ({ ...empty, ...(initial || {}) }))
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  function update(key) {
    return e => {
      const value = e.target.type === 'number'
        ? Number(e.target.value)
        : e.target.value
      setForm(f => ({ ...f, [key]: value }))
    }
  }

  function validate() {
    if (!form.title.trim()) return 'Title is required'
    if (!form.artist.trim()) return 'Artist is required'
    const y = Number(form.year)
    if (form.year !== '' && (isNaN(y) || y < 1900 || y > 2100)) {
      return 'Year looks off'
    }
    return null
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (v) {
      setErr(v)
      return
    }
    setBusy(true)
    setErr('')
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        artist: form.artist.trim(),
        year: form.year === '' ? null : Number(form.year),
        rating: Number(form.rating)
      })
    } catch (e) {
      setErr(e.message || 'Could not save')
      setBusy(false)
    }
  }

  return (
    <form className="rec-form" onSubmit={handleSubmit} noValidate>
      <div className="two-col">
        <label>
          Title
          <input value={form.title} onChange={update('title')} autoFocus />
        </label>
        <label>
          Artist
          <input value={form.artist} onChange={update('artist')} />
        </label>
      </div>

      <div className="two-col">
        <label>
          Year
          <input
            type="number"
            value={form.year}
            onChange={update('year')}
            placeholder="e.g. 1977"
          />
        </label>
        <label>
          Genre
          <select value={form.genre} onChange={update('genre')}>
            {GENRES.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Cover image URL
        <input
          value={form.coverUrl}
          onChange={update('coverUrl')}
          placeholder="https://…"
        />
      </label>

      <label>
        Rating: <span className="rating-val">{form.rating} / 5</span>
        <input
          type="range"
          min="1"
          max="5"
          value={form.rating}
          onChange={update('rating')}
        />
      </label>

      <label>
        Notes
        <textarea
          value={form.notes}
          onChange={update('notes')}
          rows="4"
          placeholder="Anything worth remembering about this one"
        />
      </label>

      {err && <div className="form-error">{err}</div>}

      <div className="form-actions">
        <button type="submit" disabled={busy}>
          {busy ? 'Saving…' : submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
