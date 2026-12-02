import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Bean from '../components/Bean'
import { PATHS } from '../data/paths'
import { pathProgress } from '../lib/gamification'
import { PLAN } from '../lib/plan'
import { useStore } from '../lib/store'
import { useReveal } from '../lib/motion'

const STEP_ICON = { course: 'cup', days: 'book', book: 'book', creative: 'pen', group: 'users' }

function stepLink(step, state) {
  switch (step.type) {
    case 'course':
      return `/estudio/${step.course}`
    case 'days': {
      for (let d = step.from; d <= step.to; d++) if (!state.readDays[d]) return `/leer/${d}`
      return `/leer/${step.from}`
    }
    case 'book': {
      const days = PLAN.filter((d) => d.books.includes(step.book))
      return `/leer/${(days.find((d) => !state.readDays[d.day]) || days[0]).day}`
    }
    case 'creative':
      return '/creativo'
    default:
      return '/comunidad'
  }
}

const NODE_H = 132

function PathView({ path, state }) {
  const progress = useMemo(() => pathProgress(path, state), [path, state])
  const n = progress.steps.length
  const xs = progress.steps.map((_, i) => (i % 2 === 0 ? 20 : 80))
  let d = `M${xs[0]},50`
  for (let i = 1; i < n; i++) d += ` C${xs[i - 1]},${(i - 1) * 100 + 105} ${xs[i]},${i * 100 - 5} ${xs[i]},${i * 100 + 50}`

  return (
    <section className="route" data-reveal>
      <header className="route__head">
        <div>
          <h2 className="h3">{path.title}</h2>
          <p className="muted">{path.blurb}</p>
        </div>
        <p className="mono route__count">
          {progress.done}/{n}
        </p>
      </header>

      <ol className="path" style={{ '--node-h': `${NODE_H}px`, height: n * NODE_H }}>
        <svg className="path__svg" viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={d} fill="none" className="path__line" vectorEffect="non-scaling-stroke" />
        </svg>
        {progress.steps.map((s, i) => {
          const status = s.done ? 'done' : i === progress.current ? 'current' : 'pending'
          return (
            <li key={s.title} className={`path__step path__step--${i % 2 === 0 ? 'l' : 'r'} is-${status}`}>
              <span className="path__node">
                {s.done ? <Bean state="roast" size={30} /> : <Icon name={STEP_ICON[s.type]} size={22} />}
              </span>
              <Link to={stepLink(s, state)} className="path__card">
                <small className="mono">{s.done ? 'Hecho' : i === progress.current ? 'Sigue' : `Paso ${i + 1}`}</small>
                <strong>{s.title}</strong>
                <span className="muted">{s.note}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default function Rutas() {
  const state = useStore()
  const ref = useRef(null)
  useReveal(ref)
  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Rutas de aprendizaje</p>
        <h1 className="h1">Un camino, paso a paso</h1>
        <p className="lede">Cada ruta mezcla lectura, cursos, algo creativo y comunidad. Avanzas a tu ritmo y el camino se marca solo.</p>
      </header>
      <div className="routes">
        {PATHS.map((p) => (
          <PathView key={p.id} path={p} state={state} />
        ))}
      </div>
    </div>
  )
}
