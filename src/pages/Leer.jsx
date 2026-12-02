import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import BeanMap, { BeanLegend } from '../components/BeanMap'
import { Ring } from '../components/Meters'
import { toast } from '../components/Toast'
import { actions, useStore } from '../lib/store'
import { computeStats } from '../lib/gamification'
import { getDay, PLAN } from '../lib/plan'
import { fullDate, todayISO } from '../lib/dates'
import { useReveal } from '../lib/motion'
import { STEPS } from '../data/questions'

function Start() {
  const [mode, setMode] = useState('today')
  const [date, setDate] = useState(todayISO())
  return (
    <>
      <header className="page__head">
        <p className="eyebrow">Plan de lectura</p>
        <h1 className="h1">La Biblia en un año</h1>
        <p className="lede">
          De Génesis a Apocalipsis en 365 días. Cada lectura trae un poco de contexto, tres preguntas para pensar y un espacio para tus apuntes.
        </p>
      </header>

      <div className="start">
        <section className="tile" data-reveal>
          <p className="tile__kicker">Cómo funciona cada día</p>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <span className="steps__n mono">{i + 1}</span>
                <div>
                  <strong>{s.label}</strong>
                  <span className="muted">{s.hint}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted">
            Entre 28 y 176 versículos por día, unos 10 minutos en promedio. Si te atrasas, el plan espera: puedes retomar sin reiniciar.
          </p>
        </section>

        <section className="tile tile--dark" data-reveal data-delay="0.05">
          <p className="tile__kicker">¿Cuándo empiezas?</p>
          <div className="choices" role="radiogroup" aria-label="Fecha de inicio">
            <label className={mode === 'today' ? 'choice is-on' : 'choice'}>
              <input type="radio" name="inicio" checked={mode === 'today'} onChange={() => (setMode('today'), setDate(todayISO()))} />
              <span>Hoy</span>
            </label>
            <label className={mode === 'date' ? 'choice is-on' : 'choice'}>
              <input type="radio" name="inicio" checked={mode === 'date'} onChange={() => setMode('date')} />
              <span>Otra fecha</span>
            </label>
          </div>
          {mode === 'date' && (
            <div className="field">
              <label className="field__label" htmlFor="fecha-inicio">Día 1</label>
              <input id="fecha-inicio" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          )}
          <p className="tile__text">Tu día 1 será el {fullDate(date)}.</p>
          <button type="button" className="btn btn--amber" onClick={() => (actions.startPlan(date), toast('Plan iniciado. Buen comienzo.'))}>
            Empezar el plan <Icon name="right" size={18} />
          </button>
        </section>
      </div>

      <section className="section" data-reveal>
        <p className="eyebrow">Así empiezan tus primeros días</p>
        <ul className="preview-days">
          {PLAN.slice(0, 4).map((d) => (
            <li key={d.day}>
              <span className="mono">Día {d.day}</span>
              <strong>{d.label}</strong>
              <span className="muted">{d.minutes} min</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default function Leer() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const ref = useRef(null)
  useReveal(ref)
  const [confirm, setConfirm] = useState(false)

  if (!state.startDate) {
    return (
      <div className="wrap page" ref={ref}>
        <Start />
      </div>
    )
  }

  const next = getDay(stats.nextUnread)

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Plan de lectura · desde el {fullDate(state.startDate)}</p>
        <h1 className="h1">{stats.finished ? 'Terminaste la Biblia' : `Día ${stats.todayNumber} de 365`}</h1>
      </header>

      <div className="read-top">
        <section className="tile tile--dark read-top__next" data-reveal>
          {stats.finished ? (
            <>
              <p className="tile__kicker">Año completo</p>
              <h2 className="tile__title">Leíste de Génesis a Apocalipsis</h2>
              <Link to="/certificados" className="btn btn--amber">
                <Icon name="award" size={18} /> Pedir mi certificado
              </Link>
            </>
          ) : (
            <>
              <p className="tile__kicker">{stats.behind > 1 ? 'Para retomar' : stats.readToday ? 'Siguiente lectura' : 'Hoy en la mesa'}</p>
              <h2 className="tile__title">{next.label}</h2>
              <p className="tile__text">Día {next.day} · unos {next.minutes} minutos</p>
              <Link to={`/leer/${next.day}`} className="btn btn--amber">
                Leer ahora <Icon name="right" size={18} />
              </Link>
            </>
          )}
        </section>

        <section className="tile read-top__ring" data-reveal data-delay="0.05">
          <Ring value={stats.pct} size={112} stroke={10} label={`${Math.round(stats.pct * 100)}% leído`}>
            <strong className="mono">{Math.round(stats.pct * 100)}%</strong>
          </Ring>
          <dl className="facts">
            <div><dt>Leídos</dt><dd>{stats.readCount}</dd></div>
            <div><dt>Racha</dt><dd>{stats.streak}</dd></div>
            <div><dt>Pendientes</dt><dd>{stats.behind}</dd></div>
          </dl>
        </section>
      </div>

      <section className="section" data-reveal>
        <header className="section__head section__head--row">
          <h2 className="h3">Tus 365 granos</h2>
          <BeanLegend />
        </header>
        <BeanMap state={state} stats={stats} size={28} />
      </section>

      <details className="settings" data-reveal>
        <summary>Opciones del plan</summary>
        <div className="settings__body">
          <p className="muted">Reiniciar vuelve el día 1 a hoy y borra las lecturas marcadas, tus respuestas y tus apuntes de lectura.</p>
          {confirm ? (
            <div className="row row--wrap">
              <button type="button" className="btn btn--danger btn--sm" onClick={() => (actions.restartPlan(), setConfirm(false), toast('Plan reiniciado'))}>
                Sí, reiniciar
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirm(false)}>
                Cancelar
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirm(true)}>
              Reiniciar el plan
            </button>
          )}
        </div>
      </details>
    </div>
  )
}
