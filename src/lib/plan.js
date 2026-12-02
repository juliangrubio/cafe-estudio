import structure from '../data/structure.json'
import { BOOKS, bookById, refLabel } from '../data/books'
import { buildPlan } from './planBuilder'

export const TOTAL_DAYS = 365

if (structure.abbrevs.some((a, i) => a !== BOOKS[i].id)) {
  // Si cambias la Biblia por otra con otro orden de libros, hay que avisar.
  console.warn('El orden de libros de biblia.json no coincide con src/data/books.js')
}

const WORDS_PER_VERSE = 24.5
const WORDS_PER_MINUTE = 190

const raw = buildPlan(structure.counts, TOTAL_DAYS)

export const PLAN = raw.map((chs, i) => {
  const chapters = chs.map((ch) => ({ book: BOOKS[ch.b].id, chapter: ch.c, verses: ch.v }))
  const verses = chapters.reduce((n, c) => n + c.verses, 0)

  // Género del día = el del libro con más capítulos en esa jornada.
  const tally = new Map()
  for (const c of chapters) tally.set(c.book, (tally.get(c.book) || 0) + 1)
  const mainBook = [...tally.entries()].sort((a, b) => b[1] - a[1])[0][0]

  return {
    day: i + 1,
    chapters,
    verses,
    minutes: Math.max(2, Math.round((verses * WORDS_PER_VERSE) / WORDS_PER_MINUTE)),
    label: refLabel(chapters),
    books: [...tally.keys()],
    mainBook,
    genre: bookById(mainBook).genre,
    // Verdadero cuando el día abre un libro nuevo: se muestra su introducción completa.
    opensBook: chapters.filter((c) => c.chapter === 1).map((c) => c.book),
  }
})

export const getDay = (n) => PLAN[Math.min(TOTAL_DAYS, Math.max(1, n)) - 1]

/** Día del plan en el que se lee un capítulo concreto. */
export function dayForChapter(book, chapter) {
  return PLAN.find((d) => d.chapters.some((c) => c.book === book && c.chapter === chapter))?.day ?? 1
}

/** Doce «meses» del plan (≈30 días) con el rango de libros que cubren. */
export const PLAN_MONTHS = Array.from({ length: 12 }, (_, m) => {
  const from = Math.floor((m * TOTAL_DAYS) / 12) + 1
  const to = Math.floor(((m + 1) * TOTAL_DAYS) / 12)
  const first = bookById(PLAN[from - 1].chapters[0].book).name
  const lastDay = PLAN[to - 1]
  const last = bookById(lastDay.chapters[lastDay.chapters.length - 1].book).name
  return { index: m + 1, from, to, label: first === last ? first : `${first} – ${last}` }
})
