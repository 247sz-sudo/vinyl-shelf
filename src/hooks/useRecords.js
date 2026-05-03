import { useCallback, useEffect, useState } from 'react'
import api from '../api/client.js'

export default function useRecords(userId) {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    try {
      const res = await api.get('/records', {
        params: { userId, _sort: 'dateAdded', _order: 'desc' }
      })
      setRecords(res.data)
      setError(null)
    } catch {
      setError('Could not load your records')
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    load()
  }, [load])

  return { records, loading, error, reload: load }
}
