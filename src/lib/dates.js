// Fechas locales en formato AAAA-MM-DD. Evitamos toISOString() porque pasa a UTC
// y un devocional leído a las 23:30 caería en el día siguiente.

const pad = (n) => String(n).padStart(2, '0')

export const toISO = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function fromISO(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(iso, n) {
  const d = fromISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export function diffDays(a, b) {
  const ms = fromISO(b).setHours(12) - fromISO(a).setHours(12)
  return Math.round(ms / 86400000)
}

export const todayISO = () => toISO(new Date())

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const DAY_INITIALS = ['D', 'L', 'M', 'X', 'J', 'V', 'S']

export function longDate(iso) {
  const d = fromISO(iso)
  return `${DAYS[d.getDay()]} ${d.getDate()} de ${MONTHS[d.getMonth()]}`
}

export function shortDate(iso) {
  const d = fromISO(iso)
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`
}

export function fullDate(iso) {
  const d = fromISO(iso)
  return `${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()}`
}

export const weekdayIndex = (iso) => fromISO(iso).getDay()

/** Semana ISO aproximada, para rotar propuestas semanales. */
export function weekNumber(iso = todayISO()) {
  const d = fromISO(iso)
  const start = new Date(d.getFullYear(), 0, 1)
  return Math.floor((d - start) / 604800000)
}
