import React from 'react'
import { getTickets } from '../utils/storage'
import { Link } from 'react-router-dom'

function calculateStats(tickets) {
  const total = tickets.length
  const open = tickets.filter((t) => t.status === 'open').length
  const inProgress = tickets.filter((t) => t.status === 'in_progress').length
  const closed = tickets.filter((t) => t.status === 'closed').length
  return { total, open, inProgress, closed }
}

export default function Dashboard() {
  const tickets = getTickets()
  const stats = calculateStats(tickets)

  return (
    <section>
      <h2>Dashboard</h2>
      <div className="grid grid-cols-4 gap-16 stats-grid" style={{ marginTop: 16 }}>
        <div className="card">
          <h3>Total tickets</h3>
          <p className="stat-value">{stats.total}</p>
        </div>

        <div className="card">
          <h3>Open</h3>
          <p className="stat-value">{stats.open}</p>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <p className="stat-value">{stats.inProgress}</p>
        </div>

        <div className="card">
          <h3>Closed</h3>
          <p className="stat-value">{stats.closed}</p>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <Link to="/tickets" className="btn btn-primary">Manage Tickets</Link>
      </div>
    </section>
  )
}
