import React from 'react'
import StatusTag from '../../components/StatusTag'

export default function TicketCard({ ticket, onEdit, onDelete }) {
  return (
    <article className="card" aria-labelledby={`ticket-${ticket.id}-title`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
        <h3 id={`ticket-${ticket.id}-title`} style={{ margin: 0 }}>{ticket.title}</h3>
        <StatusTag status={ticket.status} />
      </div>

      <p style={{ marginTop: 8 }}>{ticket.description ? ticket.description.slice(0, 140) : '—'}</p>

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button className="btn btn-outline" onClick={onEdit}>Edit</button>
        <button className="btn btn-danger" onClick={onDelete}>Delete</button>
      </div>
    </article>
  )
}
