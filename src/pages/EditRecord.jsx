import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import RecordForm from './RecordForm.jsx'

export default function EditRecord() {
  const { id } = useParams()
  const { user } = useAuth()
  const nav = useNavigate()

  const [initial, setInitial] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    api
      .get(`/records/${id}`)
      .then(res => {
        if (String(res.data.userId) !== String(user.id)) {
          setErr('Not your record.')
          return
        }
        setInitial(res.data)
      })
      .catch(() => setErr('Record not found.'))
  }, [id, user.id])

  async function handleUpdate(data) {
    await api.put(`/records/${id}`, { ...initial, ...data })
    nav(`/collection/${id}`)
  }

  if (err) return <p style={{ color: '#f2a0a0' }}>{err}</p>
  if (!initial) return <p style={{ color: '#888' }}>Loading…</p>

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Edit record</h1>
      <RecordForm
        initial={initial}
        onSubmit={handleUpdate}
        submitLabel="Save changes"
        onCancel={() => nav(`/collection/${id}`)}
      />
    </div>
  )
}
