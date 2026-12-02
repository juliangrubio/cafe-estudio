// Estado de la persona. Vive en localStorage; cuando haya servidor, solo hay que
// reemplazar `commit` y las acciones por llamadas a la API (el resto de la app no cambia).
import { useSyncExternalStore } from 'react'
import { addDays, todayISO } from './dates'
import { COURSES } from '../data/courses'

const KEY = 'cafe-estudio:v1'

const fresh = () => ({
  v: 1,
  name: '',
  theme: 'system', // 'system' | 'light' | 'dark'
  startDate: null, // día 1 del plan
  readDays: {}, // día → fecha en que se marcó
  answers: {}, // día → { 0: '', 1: '', 2: '' }
  notes: {}, // día → apunte
  highlights: {}, // 'gn.1.1' → 'amber' | 'moss' | 'berry'
  verseNotes: {}, // 'gn.1.1' → texto
  lessonsDone: {}, // curso → [números de lección]
  certs: {}, // 'plan' | 'course:id' → { name, date, code }
  groups: [], // ids de grupos
  inbox: [], // mensajes privados
  creations: [], // cuaderno creativo
  reminder: null,
  demo: false,
})

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || 'null')
    return parsed ? { ...fresh(), ...parsed } : fresh()
  } catch {
    return fresh()
  }
}

let state = load()
const subs = new Set()
let lastSaveFailed = false

function commit(next) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
    lastSaveFailed = false
  } catch {
    lastSaveFailed = true // cuota llena o almacenamiento bloqueado: la sesión sigue funcionando
  }
  applyTheme(state.theme)
  subs.forEach((fn) => fn())
}

const update = (fn) => commit(fn(state))

export const getState = () => state
export const saveFailed = () => lastSaveFailed
export const useStore = () => useSyncExternalStore((fn) => (subs.add(fn), () => subs.delete(fn)), getState)

export function applyTheme(theme) {
  const root = document.documentElement
  if (theme === 'light' || theme === 'dark') root.dataset.theme = theme
  else delete root.dataset.theme
}
applyTheme(state.theme)

const uid = () => Math.random().toString(36).slice(2, 9)
const certCode = () => `CE-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

export const actions = {
  setName: (name) => update((s) => ({ ...s, name })),
  setTheme: (theme) => update((s) => ({ ...s, theme })),

  startPlan(date = todayISO()) {
    update((s) => ({ ...s, startDate: date }))
  },
  restartPlan() {
    update((s) => ({ ...s, startDate: todayISO(), readDays: {}, answers: {}, notes: {} }))
  },

  /** Marca o desmarca un día. Devuelve true si quedó leído. */
  toggleDay(day) {
    const wasRead = Boolean(state.readDays[day])
    update((s) => {
      const readDays = { ...s.readDays }
      if (wasRead) delete readDays[day]
      else readDays[day] = todayISO()
      return { ...s, readDays, startDate: s.startDate ?? todayISO() }
    })
    return !wasRead
  },
  saveAnswer: (day, i, text) =>
    update((s) => ({ ...s, answers: { ...s.answers, [day]: { ...s.answers[day], [i]: text } } })),
  saveNote: (day, text) => update((s) => ({ ...s, notes: { ...s.notes, [day]: text } })),

  setHighlight(ref, color) {
    update((s) => {
      const highlights = { ...s.highlights }
      if (color) highlights[ref] = color
      else delete highlights[ref]
      return { ...s, highlights }
    })
  },
  setVerseNote(ref, text) {
    update((s) => {
      const verseNotes = { ...s.verseNotes }
      if (text.trim()) verseNotes[ref] = text
      else delete verseNotes[ref]
      return { ...s, verseNotes }
    })
  },

  toggleLesson(courseId, n) {
    update((s) => {
      const list = new Set(s.lessonsDone[courseId] || [])
      if (list.has(n)) list.delete(n)
      else list.add(n)
      return { ...s, lessonsDone: { ...s.lessonsDone, [courseId]: [...list].sort((a, b) => a - b) } }
    })
  },

  issueCert(key, name) {
    update((s) => ({
      ...s,
      name: s.name || name,
      certs: { ...s.certs, [key]: { name, date: todayISO(), code: s.certs[key]?.code || certCode() } },
    }))
  },

  joinGroup: (id) => update((s) => ({ ...s, groups: s.groups.includes(id) ? s.groups : [...s.groups, id] })),
  leaveGroup: (id) => update((s) => ({ ...s, groups: s.groups.filter((g) => g !== id) })),

  sendMessage(to, text) {
    update((s) => ({
      ...s,
      inbox: [{ id: uid(), to, text, date: todayISO(), replies: [] }, ...s.inbox],
    }))
  },
  deleteMessage: (id) => update((s) => ({ ...s, inbox: s.inbox.filter((m) => m.id !== id) })),

  addCreation(entry) {
    update((s) => ({ ...s, creations: [{ id: uid(), date: todayISO(), ...entry }, ...s.creations] }))
  },
  removeCreation: (id) => update((s) => ({ ...s, creations: s.creations.filter((c) => c.id !== id) })),

  setReminder: (reminder) => update((s) => ({ ...s, reminder })),

  loadDemo() {
    const today = todayISO()
    const start = addDays(today, -47) // hoy es el día 48
    const readDays = {}
    const late = new Set([9, 21, 30]) // leídos con atraso
    for (let d = 1; d <= 47; d++) {
      if (d === 12 || d === 33) continue // dos días sin leer
      readDays[d] = addDays(start, d - 1 + (late.has(d) ? 2 : 0))
    }
    commit({
      ...fresh(),
      name: 'Ana',
      theme: state.theme,
      startDate: start,
      readDays,
      answers: {
        1: { 0: 'Dios crea con su palabra y todo lo llama bueno.', 1: 'Nada de lo creado nace por casualidad.', 2: 'Dar gracias por lo cotidiano antes de pedir.' },
        2: { 0: 'Dios sopla aliento en el ser humano.' },
      },
      notes: { 1: 'La repetición «y vio Dios que era bueno» me hizo parar.' },
      lessonsDone: Object.fromEntries(
        COURSES.filter((c) => ['leer-biblia', 'orar'].includes(c.id)).map((c) => [
          c.id,
          c.id === 'leer-biblia' ? c.lessons.map((_, i) => i + 1) : [1, 2],
        ]),
      ),
      certs: { 'course:leer-biblia': { name: 'Ana', date: addDays(today, -9), code: 'CE-DEMO-0001' } },
      groups: ['lunes-juan'],
      inbox: [
        {
          id: 'demo1',
          to: 'Líder de Café Estudio',
          text: '¿Podemos hablar de cómo leer Levítico sin desanimarme?',
          date: addDays(today, -3),
          replies: [{ from: 'Líder de Café Estudio', text: 'Claro. Te propongo que lo leas buscando una sola idea: cómo se acerca un pueblo a un Dios santo. Lo vemos el lunes en la mesa.', date: addDays(today, -2) }],
        },
      ],
      creations: [
        { id: 'demo-c1', date: addDays(today, -6), kind: 'Poema', title: 'Prado', text: 'No pedí pastos verdes,\npedí llegar a fin de mes.\nEl pastor me dio las dos cosas\ny aprendí a diferenciarlas.', prompt: 'El pastor', img: null },
      ],
      demo: true,
    })
  },

  resetAll() {
    commit({ ...fresh(), theme: state.theme })
  },
}
