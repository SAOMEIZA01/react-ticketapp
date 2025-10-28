import React, { useState, useEffect } from 'react'
import { showToast } from '../../utils/toast'

const STATUS_VALUES = ['open', 'in_progress', 'closed']
const PRIORITY = ['low', 'medium', 'high']

export default function TicketForm({ onSubmit, initial = null }) {
  const [title, setTitle] = useState(initial ? initial.title : '')
  const [status, setStatus] = useState(initial ? initial.status : 'open')
  const [description, setDescription] = useState(initial ? initial.description : '')
  const [priority, setPriority] = useState(initial ? initial.priority : 'medium')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setErrors({})
  }, [title, status, description, priority])

  function validate() {
    const err = {}
    if (!title.trim()) err.title = 'Title is required.'
    if (!STATUS_VALUES.includes(status)) err.status = "Status must be 'open', 'in_progress' or 'closed'."
    if (description && description.trim().length > 0 && description.trim().length < 10) err.description = 'Description must be at least 10 characters if provided.'
    if (priority && !PRIORITY.includes(priority)) err.priority = 'Invalid priority.'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) {
      showToast('Please fix form errors.', 'error')
      return
    }
    onSubmit({ title: title.trim(), status, description: description.trim(), priority })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card">
      <div className="form-group">
        <label htmlFor="title">Title <span aria-hidden>*</span></label>
        <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} aria-describedby={errors.title ? 'error-title' : undefined} />
        {errors.title && <small id="error-title" className="form-error">{errors.title}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="status">Status <span aria-hidden>*</span></label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} aria-describedby={errors.status ? 'error-status' : undefined}>
          {STATUS_VALUES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
        </select>
        {errors.status && <small id="error-status" className="form-error">{errors.status}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          {PRIORITY.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea id="description" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} aria-describedby={errors.description ? 'error-description' : undefined} />
        {errors.description && <small id="error-description" className="form-error">{errors.description}</small>}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" className="btn btn-primary">Save</button>
      </div>
    </form>
  )
}
