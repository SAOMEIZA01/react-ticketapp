import React, { useEffect, useState } from 'react'
import { getTickets, setTickets } from '../../utils/storage'
import TicketCard from './TicketCard'
import TicketForm from './TicketForm'
import { v4 as uuidv4 } from 'uuid'
import { showToast } from '../../utils/toast'

export default function TicketsList() {
  const [tickets, setLocalTickets] = useState([])
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    setLocalTickets(getTickets())
  }, [])

  function handleCreate(data) {
    // validation handled in TicketForm
    const newTicket = {
      id: uuidv4(),
      title: data.title,
      status: data.status,
      description: data.description || '',
      priority: data.priority || 'medium',
      createdAt: Date.now()
    }
    const next = [newTicket, ...tickets]
    setTickets(next)
    setLocalTickets(next)
    showToast('Ticket created', 'info')
    setShowForm(false)
  }

  function handleUpdate(id, updated) {
    const next = tickets.map((t) => (t.id === id ? { ...t, ...updated, updatedAt: Date.now() } : t))
    setTickets(next)
    setLocalTickets(next)
    showToast('Ticket updated', 'info')
    setEditing(null)
  }

  function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this ticket?')) return
    const next = tickets.filter((t) => t.id !== id)
    setTickets(next)
    setLocalTickets(next)
    showToast('Ticket deleted', 'info')
  }

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Tickets</h2>
        <div>
          <button className="btn btn-secondary" onClick={() => { setShowForm((s) => !s); setEditing(null) }}>
            {showForm ? 'Close' : 'Create Ticket'}
          </button>
        </div>
      </div>

      {showForm && <TicketForm onSubmit={handleCreate} />}

      <div style={{ marginTop: 16 }}>
        {tickets.length === 0 && <p>No tickets yet. Create one to get started.</p>}
        <div className="tickets-grid" style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', marginTop: 12 }}>
          {tickets.map((t) => (
            <TicketCard
              key={t.id}
              ticket={t}
              onEdit={() => { setEditing(t); setShowForm(false) }}
              onDelete={() => handleDelete(t.id)}
            />
          ))}
        </div>
      </div>

      {editing && (
        <div style={{ marginTop: 16 }}>
          <h3>Edit Ticket</h3>
          <TicketForm initial={editing} onSubmit={(data) => handleUpdate(editing.id, data)} />
        </div>
      )}
    </section>
  )
}
