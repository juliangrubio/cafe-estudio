import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Scene3D from '../components/Scene3D'
import BeanMap from '../components/BeanMap'
import Sheet from '../components/Sheet'
import ShareProgress from '../components/ShareProgress'
import { Bar } from '../components/Meters'
import { toast } from '../components/Toast'
import { actions, useStore } from '../lib/store'
import { computeStats, courseProgress } from '../lib/gamification'
import { getDay } from '../lib/plan'
import { longDate, DAY_INITIALS } from '../lib/dates'
import { useReveal } from '../lib/motion'
import { COURSES } from '../data/courses'

export default function Mesa() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const ref = useRef(null)
  useReveal(ref)
  const [share, setShare] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  const started = Boolean(state.startDate)
  const day = getDay(started ? stats.nextUnread : 1)
  const inProgress = COURSES.map((c) => ({ c, p: courseProgress(state, c) })).filter(({ p }) => p.done > 0 && !p.complete)
  const earned = stats.badges.filter((b) => b.earned)
  const pct = Math.round(stats.pct * 1000) / 10

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">{longDate(stats.today)}</p>
        <h1 className="h1">{state.name ? `Buen día, ${state.name}` : 'Tu mesa'}</h1>
        {!state.name && (
          <div className="field field--inline">
            <label className="field__label" htmlFor="nombre">¿Cómo te llamas?</label>
            <input id="nombre" type="text" placeholder="Tu nombre" autoComplete="given-name" onBlur={(e) => actions.setName(e.target.value.trim())} />
          </div>
        )}
      </header>

      <div className="bento bento--mesa">
        <section className="tile tile--dark m-today" data-reveal>
          <p className="tile__kicker">{started ? (stats.readToday ? 'Hoy ya leíste' : 'Hoy') : 'Para empezar'}</p>
          <h2 className="tile__title">{day.label}</h2>
          <p className="tile__text">
            {started ? `Día ${day.day} de 365 · unos ${day.minutes} minutos` : 'Elige cuándo empezar y recibe tu primera lectura.'}
          </p>
          <Link to={started ? `/leer/${day.day}` : '/leer'} className="btn btn--amber">
            {started ? 'Seguir leyendo' : 'Empezar el plan'} <Icon name="right" size={18} />
          </Link>
          {stats.behind > 1 && (
            <p className="tile__note">Tienes {stats.behind} lecturas pendientes. Retomar no reinicia nada.</p>
          )}
        </section>

        <section className="tile m-streak" data-reveal data-delay="0.05">
          <p className="tile__kicker">Racha</p>
          <p className="big-num">
            {stats.streak}
            <span>{stats.streak === 1 ? 'día' : 'días'}</span>
          </p>
          <ol className="week" aria-label="Últimos siete días">
            {stats.week.map((w) => (
              <li key={w.date} className={`week__day ${w.read ? 'is-read' : ''} ${w.today ? 'is-today' : ''}`}>
                <span className="week__dot" />
                <span>{DAY_INITIALS[w.weekday]}</span>
              </li>
            ))}
          </ol>
          <p className="tile__text">Mejor racha: {stats.bestStreak} {stats.bestStreak === 1 ? 'día' : 'días'}</p>
        </section>

        <section className="tile tile--dark m-cup" data-reveal data-delay="0.1">
          <p className="tile__kicker">Tu taza</p>
          <Scene3D book={false} fill={0.16 + 0.84 * stats.pct} label={`Taza con café al ${Math.round(stats.pct * 100)}%`} />
          <p className="tile__text">
            <strong className="mono">{pct.toLocaleString('es')}%</strong> de la Biblia leída
          </p>
        </section>

        <section className="tile tile--moss m-level" data-reveal>
          <p className="tile__kicker">Nivel {stats.levelIndex + 1}</p>
          <h2 className="tile__title">{stats.level.name}</h2>
          <Bar value={stats.levelPct} label="Progreso hacia el siguiente nivel" tone="light" />
          <p className="tile__text mono">
            {stats.xp} XP{stats.next ? ` · faltan ${stats.next.min - stats.xp} para ${stats.next.name}` : ' · nivel máximo'}
          </p>
          <details className="tile__details">
            <summary>¿Cómo se suma?</summary>
            <ul>
              <li>Día leído: +10</li>
              <li>Tres preguntas respondidas: +5</li>
              <li>Lección: +15 · Curso: +60</li>
              <li>Algo creado: +20 · Grupo: +10</li>
            </ul>
          </details>
        </section>

        <section className="tile m-beans" data-reveal data-delay="0.05">
          <header className="tile__row">
            <p className="tile__kicker">Tu año en granos</p>
            <Link to="/leer" className="link-arrow">
              Ver todo <Icon name="right" size={16} />
            </Link>
          </header>
          <BeanMap state={state} stats={stats} compact size={12} />
          <p className="tile__text mono">{stats.readCount} de 365 leídos</p>
        </section>

        <section className="tile m-courses" data-reveal>
          <p className="tile__kicker">Cursos en marcha</p>
          {inProgress.length ? (
            <ul className="mini-list">
              {inProgress.map(({ c, p }) => (
                <li key={c.id}>
                  <Link to={`/estudio/${c.id}`}>
                    <span>{c.title}</span>
                    <Bar value={p.pct} label={`${c.title}: ${p.done} de ${p.total} lecciones`} />
                    <small className="mono">{p.done}/{p.total} lecciones</small>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className="tile__text">Todavía no empezaste un curso.</p>
              <Link to="/estudio" className="btn btn--ghost btn--sm">
                Ver cursos
              </Link>
            </>
          )}
        </section>

        <section className="tile m-badges" data-reveal data-delay="0.05">
          <p className="tile__kicker">
            Insignias <span className="mono">{earned.length}/{stats.badges.length}</span>
          </p>
          <ul className="badges">
            {stats.badges.map((b) => (
              <li key={b.id} className={b.earned ? 'badge is-earned' : 'badge'} title={b.text}>
                <span className="badge__mark">
                  <Icon name={b.earned ? 'award' : 'lock'} size={20} />
                </span>
                <span className="badge__name">{b.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="tile tile--amber m-share" data-reveal>
          <p className="tile__kicker">Compartir</p>
          <h2 className="tile__title tile__title--sm">Muestra tu avance</h2>
          <button type="button" className="btn btn--tile" onClick={() => setShare(true)}>
            <Icon name="share" size={18} /> Crear tarjeta
          </button>
        </section>

        <Link to="/recordatorios" className="tile m-remind" data-reveal data-delay="0.05">
          <p className="tile__kicker">Hábito</p>
          <h2 className="tile__title tile__title--sm">Pon hora a tu hábito</h2>
          <span className="link-arrow">
            Configurar <Icon name="right" size={16} />
          </span>
        </Link>
      </div>

      <details className="settings" data-reveal>
        <summary>Ajustes y datos</summary>
        <div className="settings__body">
          <div className="field">
            <label className="field__label" htmlFor="ajuste-nombre">Tu nombre</label>
            <input id="ajuste-nombre" type="text" defaultValue={state.name} onBlur={(e) => actions.setName(e.target.value.trim())} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="ajuste-tema">Tema</label>
            <select id="ajuste-tema" value={state.theme} onChange={(e) => actions.setTheme(e.target.value)}>
              <option value="system">Según mi dispositivo</option>
              <option value="light">Claro</option>
              <option value="dark">Oscuro</option>
            </select>
          </div>
          <p className="muted">Tu progreso se guarda en este navegador. No se envía a ningún servidor.</p>
          <div className="row row--wrap">
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => (actions.loadDemo(), toast('Progreso de ejemplo cargado'))}>
              Cargar progreso de ejemplo
            </button>
            {confirmReset ? (
              <>
                <button type="button" className="btn btn--danger btn--sm" onClick={() => (actions.resetAll(), setConfirmReset(false), toast('Datos borrados'))}>
                  Sí, borrar todo
                </button>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmReset(false)}>
                  Cancelar
                </button>
              </>
            ) : (
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmReset(true)}>
                <Icon name="trash" size={16} /> Borrar mis datos
              </button>
            )}
          </div>
        </div>
      </details>

      <Sheet open={share} onClose={() => setShare(false)} title="Tu tarjeta de progreso" wide>
        <ShareProgress state={state} stats={stats} />
      </Sheet>
    </div>
  )
}
