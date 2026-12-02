import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import Bean from '../components/Bean'
import Passage from '../components/Passage'
import { toast } from '../components/Toast'
import { actions, getState, useStore } from '../lib/store'
import { computeStats } from '../lib/gamification'
import { getDay, TOTAL_DAYS } from '../lib/plan'
import { keyVerse, useBible } from '../lib/bible'
import { GENRES, bookById } from '../data/books'
import { CHAPTER_NOTES, questionsFor } from '../data/questions'
import { fullDate, addDays } from '../lib/dates'

function BookIntro({ book, opens, bible, chapterNumber }) {
  const verse = bible ? keyVerse(bible, book) : null
  return (
    <article className="intro">
      <header className="intro__head">
        <p className="eyebrow">{opens ? 'Empieza un libro nuevo' : `Estás en ${book.name}, capítulo ${chapterNumber}`}</p>
        <h3 className="intro__title">{book.name}</h3>
      </header>
      <p className="intro__theme">{book.theme}</p>
      {opens && (
        <dl className="intro__facts">
          <div><dt>Género</dt><dd>{GENRES[book.genre].label}</dd></div>
          <div><dt>Autor</dt><dd>{book.author}</dd></div>
          <div><dt>Fecha</dt><dd>{book.date}</dd></div>
        </dl>
      )}
      {opens && verse?.text && (
        <blockquote className="intro__verse">
          {verse.text}
          <cite>
            {book.name} {verse.chapter}:{verse.verse}
          </cite>
        </blockquote>
      )}
      <p className="intro__tip">
        <strong>Cómo leerlo: </strong>
        {GENRES[book.genre].tip}
      </p>
    </article>
  )
}

export default function Dia() {
  const { day: param } = useParams()
  const navigate = useNavigate()
  const n = Math.min(TOTAL_DAYS, Math.max(1, parseInt(param, 10) || 1))
  const d = getDay(n)
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const { status, bible, error } = useBible()
  const [justDone, setJustDone] = useState(false)
  const passageRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (String(n) !== param) navigate(`/leer/${n}`, { replace: true })
  }, [n, param, navigate])

  useEffect(() => setJustDone(false), [n])

  // Barra de lectura: cuánto del pasaje ya pasó por la pantalla.
  useEffect(() => {
    const el = passageRef.current
    if (!el) return
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight * 0.5
      setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.35 - r.top) / Math.max(1, total))))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [status, n])

  const isRead = Boolean(state.readDays[n])
  const questions = useMemo(() => questionsFor(d.genre, n), [d.genre, n])
  const answers = state.answers[n] || {}
  const notes = d.chapters
    .map((c) => ({ key: `${c.book}.${c.chapter}`, c, note: CHAPTER_NOTES[`${c.book}.${c.chapter}`] }))
    .filter((x) => x.note)
  const expected = state.startDate ? addDays(state.startDate, n - 1) : null

  const toggle = () => {
    const nowRead = actions.toggleDay(n)
    if (nowRead) {
      const s = computeStats(getState())
      setJustDone(true)
      setTimeout(() => setJustDone(false), 1600)
      toast(s.streak > 1 ? `Día ${n} leído. Llevas ${s.streak} días seguidos.` : `Día ${n} leído. Un grano más tostado.`)
    } else toast(`Día ${n} desmarcado`)
  }

  return (
    <div className="reading">
      <div className="readbar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="wrap page">
        <nav className="day__nav" aria-label="Navegación del plan">
          <Link to="/leer" className="link-arrow link-arrow--back">
            <Icon name="left" size={16} /> Plan
          </Link>
          <div className="day__pager">
            {n > 1 ? (
              <Link to={`/leer/${n - 1}`} className="icon-btn" aria-label={`Día ${n - 1}`}>
                <Icon name="left" />
              </Link>
            ) : (
              <span className="icon-btn is-disabled" aria-hidden="true"><Icon name="left" /></span>
            )}
            <span className="mono">Día {n} / {TOTAL_DAYS}</span>
            {n < TOTAL_DAYS ? (
              <Link to={`/leer/${n + 1}`} className="icon-btn" aria-label={`Día ${n + 1}`}>
                <Icon name="right" />
              </Link>
            ) : (
              <span className="icon-btn is-disabled" aria-hidden="true"><Icon name="right" /></span>
            )}
          </div>
        </nav>

        <header className="page__head">
          <p className="eyebrow">
            {GENRES[d.genre].label} · unos {d.minutes} min{expected ? ` · ${fullDate(expected)}` : ''}
          </p>
          <h1 className="h1">{d.label}</h1>
        </header>

        <section className="day__context" aria-labelledby="ctx">
          <h2 className="h4" id="ctx">Antes de leer</h2>
          {d.books.map((id) => (
            <BookIntro
              key={id}
              book={bookById(id)}
              opens={d.opensBook.includes(id)}
              bible={bible}
              chapterNumber={d.chapters.find((c) => c.book === id).chapter}
            />
          ))}
          {notes.map(({ key, c, note }) => (
            <aside className="note" key={key}>
              <p className="eyebrow">Apunte · {bookById(c.book).name} {c.chapter}</p>
              <p>{note.text}</p>
              {note.ask && <p className="note__ask">{note.ask}</p>}
            </aside>
          ))}
        </section>

        <section className="day__text" ref={passageRef} aria-labelledby="txt">
          <h2 className="h4" id="txt">La lectura</h2>
          {status === 'loading' && <p className="muted">Cargando la Biblia…</p>}
          {status === 'error' && (
            <p className="alert">
              No se pudo cargar la Biblia ({error?.message}). Revisa que exista <code>public/data/biblia.json</code>.
            </p>
          )}
          {status === 'ready' && <Passage bible={bible} chapters={d.chapters} />}
          <p className="muted day__hint">Toca un versículo para resaltarlo, anotar o compartirlo.</p>
        </section>

        <section className="day__questions" aria-labelledby="q">
          <h2 className="h4" id="q">Para pensar</h2>
          <div className="qs">
            {questions.map((q, i) => (
              <div className="q" key={q.id}>
                <label htmlFor={`q-${n}-${i}`}>
                  <span className="q__step mono">{q.label}</span>
                  <span className="q__text">{q.text}</span>
                </label>
                <textarea
                  id={`q-${n}-${i}`}
                  rows={3}
                  placeholder={q.hint}
                  value={answers[i] || ''}
                  onChange={(e) => actions.saveAnswer(n, i, e.target.value)}
                />
              </div>
            ))}
          </div>
          <div className="q">
            <label htmlFor={`nota-${n}`}>
              <span className="q__step mono">Mis apuntes</span>
              <span className="q__text">Lo que quieras recordar de esta lectura.</span>
            </label>
            <textarea id={`nota-${n}`} rows={4} value={state.notes[n] || ''} onChange={(e) => actions.saveNote(n, e.target.value)} />
          </div>
          <p className="muted">Se guarda solo, en este dispositivo.</p>
        </section>
      </div>

      <div className="dayfoot">
        <div className="wrap dayfoot__row">
          <button type="button" className={`btn ${isRead ? 'btn--done' : 'btn--moss'} ${justDone ? 'is-popping' : ''}`} onClick={toggle} aria-pressed={isRead}>
            <Bean state={isRead ? 'roast' : 'green'} size={22} className="dayfoot__bean" />
            {isRead ? 'Leído. Toca para desmarcar' : 'Marcar como leído'}
          </button>
          {n < TOTAL_DAYS && isRead && (
            <Link to={`/leer/${n + 1}`} className="btn btn--primary">
              Día {n + 1} <Icon name="right" size={18} />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
