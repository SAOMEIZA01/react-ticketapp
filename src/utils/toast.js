// simple toast API
export function showToast(message, type = 'info', timeout = 3500) {
  const evt = new CustomEvent('ticketapp:toast', {
    detail: { message, type, timeout }
  })
  window.dispatchEvent(evt)
}
