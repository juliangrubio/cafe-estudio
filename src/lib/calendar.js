// Recordatorios sin servidor: enlace «Agregar a Google Calendar» y archivo .ics
// (sirve para Apple Calendar, Outlook y también para Google).
import { addDays, toISO, weekdayIndex } from './dates'

export const WEEKDAYS = [
  { code: 'MO', label: 'L', long: 'Lunes', js: 1 },
  { code: 'TU', label: 'M', long: 'Martes', js: 2 },
  { code: 'WE', label: 'X', long: 'Miércoles', js: 3 },
  { code: 'TH', label: 'J', long: 'Jueves', js: 4 },
  { code: 'FR', label: 'V', long: 'Viernes', js: 5 },
  { code: 'SA', label: 'S', long: 'Sábado', js: 6 },
  { code: 'SU', label: 'D', long: 'Domingo', js: 0 },
]

const compact = (iso, hhmm) => `${iso.replaceAll('-', '')}T${hhmm.replace(':', '')}00`

function endTime(time, minutes) {
  const [h, m] = time.split(':').map(Number)
  const total = h * 60 + m + minutes
  const hh = String(Math.floor(total / 60) % 24).padStart(2, '0')
  const mm = String(total % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

/** Primera fecha (hoy o posterior) que cae en uno de los días elegidos. */
function firstDate(days, from = toISO()) {
  const wanted = new Set(days.map((c) => WEEKDAYS.find((w) => w.code === c).js))
  for (let i = 0; i < 7; i++) {
    const iso = addDays(from, i)
    if (wanted.has(weekdayIndex(iso))) return iso
  }
  return from
}

function rrule(days) {
  return days.length === 7 ? 'FREQ=DAILY' : `FREQ=WEEKLY;BYDAY=${days.join(',')}`
}

export function googleCalendarUrl({ title, details, time, minutes, days, location = '' }) {
  const start = firstDate(days)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    dates: `${compact(start, time)}/${compact(start, endTime(time, minutes))}`,
    recur: `RRULE:${rrule(days)}`,
    ctz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  })
  if (location) params.set('location', location)
  return `https://calendar.google.com/calendar/render?${params}`
}

const esc = (t) => t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

export function icsFile({ title, details, time, minutes, days, location = '' }) {
  const start = firstDate(days)
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cafe Estudio//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@cafe-estudio`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${compact(start, time)}`,
    `DTEND:${compact(start, endTime(time, minutes))}`,
    `RRULE:${rrule(days)}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(details)}`,
    location && `LOCATION:${esc(location)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(title)}`,
    'TRIGGER:-PT5M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean)
  return new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
}
