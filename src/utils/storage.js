// storage helpers: session and tickets
const SESSION_KEY = 'ticketapp_session'
const TICKETS_KEY = 'ticketapp_tickets'

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    console.error('Invalid session data', e)
    return null
  }
}

export function setSession(sessionObj) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getTickets() {
  try {
    const raw = localStorage.getItem(TICKETS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Invalid tickets', e)
    return []
  }
}

export function setTickets(tickets) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets))
}
