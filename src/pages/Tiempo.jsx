import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Sheet from '../components/Sheet'
import { ERAS, EVENTS } from '../data/timeline'
import { bookById } from '../data/books'
import { computeStats } from '../lib/gamification'
import { dayForChapter, getDay } from '../lib/plan'
import { useStore } from '../lib/store'

export default function Tiempo() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const trackRef = useRef(null)
  const [open, setOpen] = useState(null)
  const drag = useRef({ active: false, x: 0, left: 0, moved: false })

  const reading = state.startDate ? getDay(stats.nextUnread).books : []

  const jump = (id) => trackRef.current?.querySelector(`[data-era="${id}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
  const step = (dir) => trackRef.current?.scrollBy({ left: dir * Math.min(520, window.innerWidth * 0.8), behavior: 'smooth' })

  const onDown = (e) => {
    if (e.pointerType !== 'mouse') return
    drag.current = { active: true, x: e.clientX, left: trackRef.current.scrollLeft, moved: false }
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    trackRef.current.scrollLeft = d.left - dx
  }
  const onUp = () => (drag.current.active = false)
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.stopPropagation()
      e.preventDefault()
      drag.current.moved = false
    }
  }

  const book = open ? bookById(open.ref[0]) : null

  return (
    <div className="timeline-page">
      <div className="wrap page">
        <header className="page__head">
          <p className="eyebrow">Línea del tiempo</p>
          <h1 className="h1">De la creación a Apocalipsis</h1>
          <p className="lede">Desliza hacia el lado. Toca un acontecimiento para ver qué pasó y dónde leerlo. Las fechas son aproximadas.</p>
        </header>

        <div className="eras" role="group" aria-label="Ir a una época">
          {ERAS.map((e) => (
            <button key={e.id} type="button" className="chip" onClick={() => jump(e.id)}>
              {e.label}
            </button>
          ))}
        </div>
      </div>

      <div className="timeline-wrap">
        <div
          className="timeline"
          ref={trackRef}
          tabIndex={0}
          aria-label="Línea del tiempo bíblica, desplazable"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onClickCapture={onClickCapture}
        >
          {ERAS.map((era) => (
            <section key={era.id} data-era={era.id} className={`era era--${era.tone}`}>
              <header className="era__head">
                <h2>{era.label}</h2>
                <span className="mono">{era.span}</span>
              </header>
              <ol className="era__events">
                {EVENTS.filter((ev) => ev.era === era.id).map((ev) => {
                  const here = reading.includes(ev.ref[0])
                  return (
                    <li key={ev.title}>
                      <button type="button" className={`event ${here ? 'is-here' : ''}`} onClick={() => setOpen(ev)}>
                        <span className="event__when mono">{ev.when}</span>
                        <strong>{ev.title}</strong>
                        <span className="event__text">{ev.text}</span>
                        {here && <span className="event__here">Estás leyendo aquí</span>}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
        <div className="timeline-ctrl">
          <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Hacia atrás">
            <Icon name="left" />
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Hacia adelante">
            <Icon name="right" />
          </button>
        </div>
      </div>

      <Sheet open={Boolean(open)} onClose={() => setOpen(null)} title={open?.title || ''}>
        {open && (
          <div className="stack">
            <p className="eyebrow">{open.when}</p>
            <p className="prose-lg">{open.text}</p>
            <div className="row row--wrap">
              <Link to={`/biblia/${open.ref[0]}/${open.ref[1]}`} className="btn btn--primary btn--sm" onClick={() => setOpen(null)}>
                <Icon name="book" size={16} /> Leer {book.name} {open.ref[1]}
              </Link>
              <Link to={`/leer/${dayForChapter(open.ref[0], open.ref[1])}`} className="btn btn--ghost btn--sm" onClick={() => setOpen(null)}>
                Día {dayForChapter(open.ref[0], open.ref[1])} del plan
              </Link>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  )
}
