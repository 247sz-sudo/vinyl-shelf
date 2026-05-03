import { useNavigate } from 'react-router-dom'
import api from '../api/client.js'
import { useAuth } from '../context/AuthContext.jsx'
import RecordForm from './RecordForm.jsx'

export default function AddRecord() {
  const { user } = useAuth()
  const nav = useNavigate()

  async function handleCreate(data) {
    const payload = {
      ...data,
      userId: user.id,
      dateAdded: new Date().toISOString().slice(0, 10)
    }
    const res = await api.post('/records', payload)
    nav(`/collection/${res.data.id}`)
  }

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Add a record</h1>
      <RecordForm
        onSubmit={handleCreate}
        submitLabel="Add to shelf"
        onCancel={() => nav('/collection')}
      />
    </div>
  )
}
