import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Passage from '../components/Passage'
import Sheet from '../components/Sheet'
import { searchBible, useBible } from '../lib/bible'
import { dayForChapter } from '../lib/plan'
import { useStore } from '../lib/store'
import { BOOKS, NT, OT, bookById, GENRES } from '../data/books'
import { useReveal } from '../lib/motion'
import structure from '../data/structure.json'

// Número de capítulos por libro (structure.json se genera a partir de la Biblia).
const CHAPTER_COUNTS = Object.fromEntries(structure.abbrevs.map((a, i) => [a, structure.counts[i].length]))

function Picker({ bible }) {
  const [q, setQ] = useState('')
  const deferred = useDeferredValue(q)
  const found = useMemo(() => (deferred.trim().length > 1 && bible ? searchBible(bible, deferred) : null), [bible, deferred])
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Lector</p>
        <h1 className="h1">La Biblia</h1>
        <p className="lede">Busca una palabra o elige un libro. Toca cualquier versículo para resaltarlo o anotarlo.</p>
      </header>

      <form className="searchbar" role="search" onSubmit={(e) => e.preventDefault()}>
        <Icon name="search" />
        <label htmlFor="busqueda" className="sr-only">Buscar en la Biblia</label>
        <input
          id="busqueda"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca una palabra, por ejemplo: pastor"
          autoComplete="off"
          disabled={!bible}
        />
      </form>

      {found ? (
        <section className="results" aria-live="polite">
          <p className="muted mono">
            {found.total === 0 ? 'Sin resultados' : `${found.total.toLocaleString('es')} versículos${found.total > found.results.length ? ` · mostrando ${found.results.length}` : ''}`}
          </p>
          <ul>
            {found.results.map((r) => (
              <li key={`${r.book}.${r.chapter}.${r.verse}`}>
                <Link to={`/biblia/${r.book}/${r.chapter}?v=${r.verse}`}>
                  <span className="results__ref mono">
                    {bookById(r.book).name} {r.chapter}:{r.verse}
                  </span>
                  <span className="results__text">{r.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="shelves">
          {[['Antiguo Testamento', OT], ['Nuevo Testamento', NT]].map(([title, list]) => (
            <section key={title} data-reveal>
              <h2 className="h4">{title}</h2>
              <ul className="books">
                {list.map((b) => (
                  <li key={b.id}>
                    <Link to={`/biblia/${b.id}`} className="book-chip">
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function ChapterGrid({ book }) {
  return (
    <div>
      <header className="page__head">
        <Link to="/biblia" className="link-arrow link-arrow--back"><Icon name="left" size={16} /> Todos los libros</Link>
        <p className="eyebrow">{GENRES[book.genre].label} · {book.testament === 'AT' ? 'Antiguo' : 'Nuevo'} Testamento</p>
        <h1 className="h1">{book.name}</h1>
        <p className="lede">{book.theme}</p>
        <p className="muted mono">{book.author} · {book.date}</p>
      </header>
      <h2 className="h4">Capítulos</h2>
      <ul className="chapters">
        {Array.from({ length: CHAPTER_COUNTS[book.id] }, (_, i) => (
          <li key={i}>
            <Link to={`/biblia/${book.id}/${i + 1}`} className="chapter-chip">{i + 1}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Reader({ bible, book, chapter }) {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [picker, setPicker] = useState(false)
  const state = useStore()
  const total = CHAPTER_COUNTS[book.id]
  const verse = Number(params.get('v')) || null
  const day = dayForChapter(book.id, chapter)

  const prev = chapter > 1 ? { book: book.id, chapter: chapter - 1 } : book.index > 0 ? { book: BOOKS[book.index - 1].id, chapter: CHAPTER_COUNTS[BOOKS[book.index - 1].id] } : null
  const next = chapter < total ? { book: book.id, chapter: chapter + 1 } : book.index < BOOKS.length - 1 ? { book: BOOKS[book.index + 1].id, chapter: 1 } : null

  useEffect(() => {
    if (!verse) return
    const el = document.querySelector('.passage .verse:nth-of-type(1)')
    const target = document.querySelectorAll('.passage .verse')[verse - 1] || el
    target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    target?.classList.add('verse--flash')
    const t = setTimeout(() => target?.classList.remove('verse--flash'), 2200)
    return () => clearTimeout(t)
  }, [verse, book.id, chapter, bible])

  const go = (c) => c && navigate(`/biblia/${c.book}/${c.chapter}`)

  return (
    <div>
      <header className="page__head">
        <Link to={`/biblia/${book.id}`} className="link-arrow link-arrow--back"><Icon name="left" size={16} /> {book.name}</Link>
        <h1 className="h1">{book.name} {chapter}</h1>
        <div className="reader-bar">
          <button type="button" className="icon-btn" disabled={!prev} onClick={() => go(prev)} aria-label="Capítulo anterior"><Icon name="left" /></button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicker(true)}>
            Capítulo {chapter} de {total} <Icon name="down" size={16} />
          </button>
          <button type="button" className="icon-btn" disabled={!next} onClick={() => go(next)} aria-label="Capítulo siguiente"><Icon name="right" /></button>
        </div>
      </header>

      <Passage bible={bible} chapters={[{ book: book.id, chapter }]} showHeadings={false} />

      <footer className="reader-foot">
        <Link to={`/leer/${day}`} className="link-arrow">
          Este capítulo se lee en el día {day} del plan {state.readDays[day] ? '(ya leído)' : ''} <Icon name="right" size={16} />
        </Link>
        <div className="row row--wrap">
          {prev && <button type="button" className="btn btn--ghost btn--sm" onClick={() => go(prev)}><Icon name="left" size={16} /> Anterior</button>}
          {next && <button type="button" className="btn btn--primary btn--sm" onClick={() => go(next)}>Siguiente <Icon name="right" size={16} /></button>}
        </div>
      </footer>

      <Sheet open={picker} onClose={() => setPicker(false)} title={`${book.name}: elige un capítulo`}>
        <ul className="chapters">
          {Array.from({ length: total }, (_, i) => (
            <li key={i}>
              <Link to={`/biblia/${book.id}/${i + 1}`} className={`chapter-chip ${i + 1 === chapter ? 'is-on' : ''}`} onClick={() => setPicker(false)}>{i + 1}</Link>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  )
}

export default function Biblia() {
  const { book: bookId, chapter: chapterParam } = useParams()
  const { status, bible, error } = useBible()
  const book = bookId ? bookById(bookId) : null
  const chapter = Number(chapterParam) || null

  return (
    <div className="wrap page">
      {status === 'error' && (
        <p className="alert">No se pudo cargar la Biblia ({error?.message}). Revisa que exista <code>public/data/biblia.json</code>.</p>
      )}
      {!book && <Picker bible={bible} />}
      {book && !chapter && <ChapterGrid book={book} />}
      {book && chapter && status === 'loading' && <p className="muted">Cargando la Biblia…</p>}
      {book && chapter && status === 'ready' && (chapter >= 1 && chapter <= CHAPTER_COUNTS[book.id] ? <Reader bible={bible} book={book} chapter={chapter} /> : <p className="alert">Ese capítulo no existe.</p>)}
    </div>
  )
}
