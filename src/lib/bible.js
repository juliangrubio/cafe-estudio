// Carga de la Biblia (public/data/biblia.json) y búsqueda.
// Formato esperado: [{ abbrev, chapters: [[versículo, ...], ...] }, ...] en el orden de src/data/books.js.
import { useEffect, useState } from 'react'
import { BOOKS } from '../data/books'

const URL_JSON = `${import.meta.env.BASE_URL}data/biblia.json`

let promise = null
let cached = null

function normalize(json) {
  if (!Array.isArray(json) || json.length !== BOOKS.length) {
    throw new Error(`Se esperaban ${BOOKS.length} libros y llegaron ${Array.isArray(json) ? json.length : 'otro formato'}.`)
  }
  const map = new Map()
  json.forEach((book, i) => {
    const id = BOOKS[i].id
    const chapters = (book.chapters || []).map((ch) => ch.map((v) => (typeof v === 'string' ? v : v.text ?? v.verse ?? '')))
    map.set(id, chapters)
  })
  return map
}

export function loadBible() {
  if (!promise) {
    promise = fetch(URL_JSON)
      .then((r) => {
        if (!r.ok) throw new Error(`No se pudo leer ${URL_JSON} (${r.status}).`)
        return r.json()
      })
      .then((json) => (cached = normalize(json)))
      .catch((err) => {
        promise = null
        throw err
      })
  }
  return promise
}

/** { status: 'loading' | 'ready' | 'error', bible, error } */
export function useBible() {
  const [snap, setSnap] = useState(() => (cached ? { status: 'ready', bible: cached } : { status: 'loading', bible: null }))
  useEffect(() => {
    if (cached) return
    let live = true
    loadBible()
      .then((bible) => live && setSnap({ status: 'ready', bible }))
      .catch((error) => live && setSnap({ status: 'error', bible: null, error }))
    return () => {
      live = false
    }
  }, [])
  return snap
}

export const getChapter = (bible, bookId, chapter) => bible?.get(bookId)?.[chapter - 1] ?? null
export const getVerse = (bible, bookId, chapter, verse) => getChapter(bible, bookId, chapter)?.[verse - 1] ?? ''
export const verseRef = (bookId, chapter, verse) => `${bookId}.${chapter}.${verse}`

export function parseRef(ref) {
  const [book, chapter, verse] = ref.split('.')
  return { book, chapter: Number(chapter), verse: Number(verse) }
}

// --- Búsqueda -------------------------------------------------------------
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

let index = null
function buildIndex(bible) {
  const rows = []
  for (const b of BOOKS) {
    const chapters = bible.get(b.id) || []
    chapters.forEach((verses, c) => verses.forEach((text, v) => rows.push({ book: b.id, chapter: c + 1, verse: v + 1, text, norm: fold(text) })))
  }
  return rows
}

/** Busca versículos que contengan todas las palabras (sin distinguir tildes ni mayúsculas). */
export function searchBible(bible, query, limit = 60) {
  const terms = fold(query).split(/\s+/).filter((t) => t.length > 1)
  if (!terms.length) return { total: 0, results: [] }
  index ||= buildIndex(bible)
  const results = []
  let total = 0
  for (const row of index) {
    if (terms.every((t) => row.norm.includes(t))) {
      total++
      if (results.length < limit) results.push(row)
    }
  }
  return { total, results, terms }
}

/** Texto del primer versículo clave, para el contexto de un libro. */
export function keyVerse(bible, book) {
  const [c, v] = book.key
  return { chapter: c, verse: v, text: getVerse(bible, book.id, c, v) }
}
