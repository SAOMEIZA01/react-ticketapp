import React from 'react'

const map = {
  open: { label: 'Open', className: 'status-open' },
  in_progress: { label: 'In Progress', className: 'status-in_progress' },
  closed: { label: 'Closed', className: 'status-closed' }
}

export default function StatusTag({ status }) {
  const s = map[status] || { label: status, className: '' }
  return (
    <span className={`status-tag ${s.className}`} aria-label={`Status ${s.label}`}>
      {s.label}
    </span>
  )
}
