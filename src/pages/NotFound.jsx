import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: 48, color: '#f7d060' }}>404</h1>
      <p style={{ color: '#888', marginBottom: 20 }}>
        Nothing here. Maybe the record got misfiled.
      </p>
      <Link to="/" style={{ color: '#f7d060' }}>Back home</Link>
    </div>
  )
}
