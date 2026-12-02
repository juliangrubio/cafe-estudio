// Prepara la Biblia para la web: quita el BOM, compacta el JSON y, si se pide,
// moderniza la ortografía de la RVR 1909 (á → a, fué → fue, JEHOVA → Jehová...).
//
// Uso:
//   npm run bible -- /ruta/a/es_rvr.json            (con ortografía modernizada)
//   npm run bible -- /ruta/a/es_rvr.json --original (sin tocar el texto)
//
// Formato de entrada aceptado: [{ abbrev, chapters: [[versículo, ...], ...] }, ...]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const [src, ...flags] = process.argv.slice(2)
if (!src) {
  console.error('Falta la ruta del JSON de la Biblia.\n  npm run bible -- /ruta/a/es_rvr.json')
  process.exit(1)
}
const keepOriginal = flags.includes('--original')

const raw = readFileSync(resolve(src), 'utf8').replace(/^﻿/, '')
const books = JSON.parse(raw)
if (!Array.isArray(books) || !books.every((b) => Array.isArray(b.chapters))) {
  console.error('El JSON no tiene el formato esperado: [{ abbrev, chapters: [[...]] }]')
  process.exit(1)
}

const L = '\\p{L}'
const standalone = (word) => new RegExp(`(?<![${L}])${word}(?![${L}])`, 'gu')
const fixes = [
  [standalone('á'), 'a'],
  [standalone('Á'), 'A'],
  [standalone('ó'), 'o'],
  [standalone('fué'), 'fue'],
  [standalone('Fué'), 'Fue'],
  [standalone('vió'), 'vio'],
  [standalone('Vió'), 'Vio'],
  [standalone('dió'), 'dio'],
  [standalone('Dió'), 'Dio'],
  [standalone('fuí'), 'fui'],
  [standalone('Fuí'), 'Fui'],
  [standalone('ví'), 'vi'],
  [standalone('Ví'), 'Vi'],
]

function modernize(text) {
  // Palabras en mayúsculas al inicio del versículo ("EN el principio", "Y FUÉ", "JEHOVA").
  const words = text.split(' ')
  for (let i = 0; i < Math.min(words.length, 4); i++) {
    const m = words[i].match(/^([\p{Lu}ñ]{2,})([,;:.]*)$/u)
    if (!m) continue
    const w = m[1] === 'JEHOVA' ? 'Jehová' : m[1][0] + m[1].slice(1).toLowerCase()
    words[i] = (i === 0 ? w : w.toLowerCase()) + m[2]
  }
  let t = words.join(' ')
  for (const [re, to] of fixes) t = t.replace(re, to)
  return t
}

const clean = books.map((b) => ({
  abbrev: b.abbrev,
  chapters: b.chapters.map((ch) => ch.map((v) => (keepOriginal ? v : modernize(v)))),
}))

const out = resolve(here, '../public/data/biblia.json')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(clean))

// Versículos por capítulo: el plan de 365 días se calcula con esto (sin cargar la Biblia).
const structure = { abbrevs: clean.map((b) => b.abbrev), counts: clean.map((b) => b.chapters.map((c) => c.length)) }
const structureOut = resolve(here, '../src/data/structure.json')
mkdirSync(dirname(structureOut), { recursive: true })
writeFileSync(structureOut, JSON.stringify(structure))

const chapters = clean.reduce((n, b) => n + b.chapters.length, 0)
const verses = clean.reduce((n, b) => n + b.chapters.reduce((m, c) => m + c.length, 0), 0)
console.log(`Listo: ${clean.length} libros, ${chapters} capítulos, ${verses} versículos → public/data/biblia.json (+ src/data/structure.json)`)
console.log(keepOriginal ? 'Texto original sin cambios.' : 'Ortografía modernizada (usa --original para conservarla).')
