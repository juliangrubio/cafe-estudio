import { addDays, diffDays, todayISO, toISO } from './dates'
import { COURSES } from '../data/courses'
import { PLAN, TOTAL_DAYS } from './plan'

export const LEVELS = [
  { name: 'Semilla', min: 0 },
  { name: 'Grano', min: 120 },
  { name: 'Molienda', min: 400 },
  { name: 'Infusión', min: 1000 },
  { name: 'Taza llena', min: 2200 },
]

export function streakFrom(dates, today) {
  const set = new Set(dates)
  let cursor = set.has(today) ? today : set.has(addDays(today, -1)) ? addDays(today, -1) : null
  let n = 0
  while (cursor && set.has(cursor)) {
    n++
    cursor = addDays(cursor, -1)
  }
  return n
}

function bestStreak(dates) {
  const sorted = [...new Set(dates)].sort()
  let best = 0
  let run = 0
  let prev = null
  for (const d of sorted) {
    run = prev && diffDays(prev, d) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = d
  }
  return best
}

export const courseProgress = (state, course) => {
  const done = (state.lessonsDone[course.id] || []).length
  return { done, total: course.lessons.length, complete: done >= course.lessons.length, pct: done / course.lessons.length }
}

export function stepDone(step, state) {
  switch (step.type) {
    case 'course': {
      const c = COURSES.find((x) => x.id === step.course)
      return c ? courseProgress(state, c).complete : false
    }
    case 'days':
      for (let d = step.from; d <= step.to; d++) if (!state.readDays[d]) return false
      return true
    case 'book': {
      const days = PLAN.filter((d) => d.books.includes(step.book))
      return days.length > 0 && days.every((d) => state.readDays[d.day])
    }
    case 'creative':
      return state.creations.length >= step.count
    case 'group':
      return state.groups.length >= 1
    default:
      return false
  }
}

export function pathProgress(path, state) {
  const steps = path.steps.map((s) => ({ ...s, done: stepDone(s, state) }))
  const current = steps.findIndex((s) => !s.done)
  return { steps, current, done: steps.filter((s) => s.done).length, complete: current === -1 }
}

export function computeStats(state, today = todayISO()) {
  const readEntries = Object.entries(state.readDays)
  const readCount = readEntries.length
  const dates = readEntries.map(([, date]) => date)
  const streak = streakFrom(dates, today)

  const todayNumber = state.startDate
    ? Math.min(TOTAL_DAYS, Math.max(1, diffDays(state.startDate, today) + 1))
    : 1
  let nextUnread = 1
  while (nextUnread <= TOTAL_DAYS && state.readDays[nextUnread]) nextUnread++
  const finished = nextUnread > TOTAL_DAYS
  const behind = Array.from({ length: todayNumber }, (_, i) => i + 1).filter((d) => !state.readDays[d]).length

  const answeredDays = Object.values(state.answers).filter((a) => [0, 1, 2].every((i) => (a?.[i] || '').trim())).length
  const lessons = Object.values(state.lessonsDone).reduce((n, l) => n + l.length, 0)
  const coursesDone = COURSES.filter((c) => courseProgress(state, c).complete).length

  const xp =
    readCount * 10 + answeredDays * 5 + lessons * 15 + coursesDone * 60 + state.creations.length * 20 + state.groups.length * 10

  let levelIndex = 0
  LEVELS.forEach((l, i) => {
    if (xp >= l.min) levelIndex = i
  })
  const level = LEVELS[levelIndex]
  const next = LEVELS[levelIndex + 1] || null

  // Los últimos siete días, de más antiguo a hoy.
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i - 6)
    return { date, weekday: new Date(date + 'T12:00').getDay(), read: dates.includes(date), today: date === today }
  })

  const stats = {
    today,
    readCount,
    streak,
    bestStreak: bestStreak(dates),
    todayNumber,
    nextUnread: Math.min(nextUnread, TOTAL_DAYS),
    finished,
    behind,
    answeredDays,
    lessons,
    coursesDone,
    xp,
    level,
    levelIndex,
    next,
    levelPct: next ? (xp - level.min) / (next.min - level.min) : 1,
    week,
    pct: readCount / TOTAL_DAYS,
    readToday: dates.includes(today),
  }
  stats.badges = BADGES.map((b) => ({ ...b, earned: b.test(stats, state) }))
  return stats
}

const BADGES = [
  { id: 'primer-grano', name: 'Primer grano', text: 'Marcaste tu primera lectura.', test: (s) => s.readCount >= 1 },
  { id: 'semana', name: 'Semana completa', text: 'Siete días de lectura.', test: (s) => s.readCount >= 7 },
  { id: 'racha-7', name: 'Siete seguidos', text: 'Siete días sin faltar.', test: (s) => s.bestStreak >= 7 },
  { id: 'mes', name: 'Un mes en la mesa', text: 'Treinta días leídos.', test: (s) => s.readCount >= 30 },
  { id: 'cien', name: 'Cien días', text: 'Cien lecturas marcadas.', test: (s) => s.readCount >= 100 },
  { id: 'medio', name: 'Medio año', text: 'La mitad del camino.', test: (s) => s.readCount >= 183 },
  { id: 'anio', name: 'Año completo', text: 'Leíste toda la Biblia.', test: (s) => s.readCount >= TOTAL_DAYS },
  { id: 'preguntas', name: 'Pregunta por pregunta', text: 'Respondiste las tres preguntas en diez días.', test: (s) => s.answeredDays >= 10 },
  { id: 'curso', name: 'Curso terminado', text: 'Completaste un curso.', test: (s) => s.coursesDone >= 1 },
  { id: 'voz', name: 'Voz propia', text: 'Creaste algo con lo aprendido.', test: (_, st) => st.creations.length >= 1 },
  { id: 'grupo', name: 'En la mesa', text: 'Te uniste a un grupo.', test: (_, st) => st.groups.length >= 1 },
]

/** Estado del grano del día N: sin tocar, verde, tostado a tiempo o tostado tarde. */
export function beanState(state, day, stats) {
  const readOn = state.readDays[day]
  if (readOn) {
    if (!state.startDate) return 'roast'
    return diffDays(addDays(state.startDate, day - 1), readOn) > 0 ? 'light' : 'roast'
  }
  if (!state.startDate) return 'future'
  if (day === stats.todayNumber) return 'today'
  return day < stats.todayNumber ? 'green' : 'future'
}

export { toISO }
