import React from 'react'
import { Navigate } from 'react-router-dom'
import { getSession, clearSession } from '../utils/storage'
import { showToast } from '../utils/toast'

export default function ProtectedRoute({ children }) {
  const session = getSession()
  if (!session || session.expires < Date.now()) {
    clearSession()
    showToast('Your session has expired — please log in again.', 'error')
    return <Navigate to="/auth/login" replace />
  }
  return children
}
