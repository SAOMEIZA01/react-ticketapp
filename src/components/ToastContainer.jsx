import React, { useEffect, useState } from 'react'

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    function handler(e) {
      const { message, type, timeout } = e.detail
      const id = Date.now() + Math.random()
      setToasts((t) => [...t, { id, message, type }])
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== id))
      }, timeout)
    }

    window.addEventListener('ticketapp:toast', handler)
    return () => window.removeEventListener('ticketapp:toast', handler)
  }, [])

  return (
    <div
      id="toast-container"
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        right: 16,
        top: 16,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`toast toast-${t.type}`}
          style={{
            padding: '0.6rem 0.9rem',
            background: t.type === 'error' ? '#fee2e2' : '#eef2ff',
            border: '1px solid rgba(0,0,0,0.06)',
            borderRadius: 8,
            boxShadow: 'var(--shadow)',
            color: '#0f172a',
            minWidth: 200
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
