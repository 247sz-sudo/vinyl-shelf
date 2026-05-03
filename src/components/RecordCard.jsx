import { Link } from 'react-router-dom'
import './RecordCard.css'

export default function RecordCard({ record }) {
  return (
    <Link to={`/collection/${record.id}`} className="card">
      <div className="cover-wrap">
        {record.coverUrl ? (
          <img src={record.coverUrl} alt={record.title} />
        ) : (
          <div className="cover-fallback">{record.title[0]}</div>
        )}
      </div>
      <div className="meta">
        <h3>{record.title}</h3>
        <p>{record.artist}</p>
        <div className="row">
          <span className="tag">{record.genre}</span>
          <span className="year">{record.year}</span>
        </div>
      </div>
    </Link>
  )
}
