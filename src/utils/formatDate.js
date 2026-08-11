const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

function isSameCalendarDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function subtractDays(date, days) {
  const result = new Date(date)
  result.setDate(result.getDate() - days)
  return result
}

// Fecha completa en español, p. ej. "6 de agosto de 2026".
export function formatFullDate(dateInput) {
  const date = new Date(dateInput)
  return `${date.getDate()} de ${MONTHS_ES[date.getMonth()]} de ${date.getFullYear()}`
}

// Formatea una fecha en español, de forma relativa cuando es reciente
// ("Ahora mismo", "Hace 5 minutos", "Hace 2 horas", "Ayer") y con fecha
// completa cuando es más antigua.
export function formatRelativeDate(dateInput) {
  const date = new Date(dateInput)
  const now = new Date()
  const diffSeconds = Math.floor((now - date) / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSeconds < 60) {
    return 'Ahora mismo'
  }
  if (diffMinutes < 60) {
    return `Hace ${diffMinutes} minuto${diffMinutes === 1 ? '' : 's'}`
  }
  if (diffHours < 24) {
    return `Hace ${diffHours} hora${diffHours === 1 ? '' : 's'}`
  }
  if (isSameCalendarDay(subtractDays(now, 1), date)) {
    return 'Ayer'
  }
  if (diffDays < 7) {
    return `Hace ${diffDays} día${diffDays === 1 ? '' : 's'}`
  }

  return formatFullDate(dateInput)
}
