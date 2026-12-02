import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Scene3D from '../components/Scene3D'
import BeanMap from '../components/BeanMap'
import { useStore } from '../lib/store'
import { computeStats } from '../lib/gamification'
import { getDay } from '../lib/plan'
import { useReveal } from '../lib/motion'
import { GENRES } from '../data/books'
import { CATEGORIES, COURSES } from '../data/courses'
import { PROMPTS } from '../data/creative'
import { GROUPS } from '../data/groups'
import { CHURCH } from '../data/church'
import { weekNumber } from '../lib/dates'
import { WEEKDAYS } from '../lib/calendar'

function Today({ state, stats }) {
  const started = Boolean(state.startDate)
  const day = getDay(started ? stats.nextUnread : 1)
  const caughtUp = started && stats.readToday && stats.nextUnread > stats.todayNumber
  return (
    <section className="wrap today" data-reveal>
      <div className="ticket">
        <div className="ticket__stub">
          <span className="eyebrow">Día</span>
          <strong className="ticket__num">{day.day}</strong>
          <span className="ticket__of">de 365</span>
        </div>
        <div className="ticket__main">
          <p className="eyebrow">{!started ? 'Para empezar' : caughtUp ? 'Hoy ya estás al día' : stats.behind > 1 ? 'Para retomar' : 'Hoy en la mesa'}</p>
          <h2 className="h3">{day.label}</h2>
          <p className="muted">
            Unos {day.minutes} minutos · {GENRES[day.genre].label}
          </p>
          <Link to={started ? `/leer/${day.day}` : '/leer'} className="btn btn--moss">
            {started ? 'Leer ahora' : 'Empezar el plan'} <Icon name="right" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Bento({ state, stats }) {
  const week = weekNumber()
  const prompt = PROMPTS[week % PROMPTS.length]
  const group = GROUPS[0]
  const counts = CATEGORIES.map((c) => ({ ...c, n: COURSES.filter((x) => x.category === c.id).length }))
  const activeDays = new Set(['MO', 'WE', 'FR'])

  return (
    <section className="wrap section">
      <header className="section__head" data-reveal>
        <p className="eyebrow">Qué hay en la mesa</p>
        <h2 className="h2">Ocho maneras de acercarte a la Palabra</h2>
      </header>

      <div className="bento">
        <Link to="/leer" className="tile tile--dark b-read" data-reveal>
          <p className="tile__kicker">Lectura</p>
          <h3 className="tile__title">La Biblia en un año</h3>
          <p className="tile__text">De Génesis a Apocalipsis en 365 días, con contexto y tres preguntas en cada lectura. Cada día leído tuesta un grano.</p>
          <div className="tile__visual">
            <BeanMap state={state} stats={stats} compact size={15} />
          </div>
        </Link>

        <Link to="/estudio" className="tile tile--moss b-study" data-reveal data-delay="0.05">
          <p className="tile__kicker">Estudio</p>
          <h3 className="tile__title">Cursos en tres mesas</h3>
          <ul className="tile__list">
            {counts.map((c) => (
              <li key={c.id}>
                <span>{c.label}</span>
                <span className="mono">{c.n}</span>
              </li>
            ))}
          </ul>
        </Link>

        <Link to="/comunidad" className="tile tile--paper b-group" data-reveal data-delay="0.1">
          <p className="tile__kicker">Comunidad</p>
          <h3 className="tile__title">Grupos de 5 a 10</h3>
          <div className="seats" aria-label={`${group.members} de 10 lugares ocupados`}>
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={i < group.members ? 'seat seat--taken' : 'seat'} />
            ))}
          </div>
          <p className="tile__text mono">{group.name}</p>
        </Link>

        <Link to="/certificados" className="tile tile--amber b-cert" data-reveal>
          <p className="tile__kicker">Certificados</p>
          <div className="mini-ticket" aria-hidden="true">
            <span className="mini-ticket__title">Certificado</span>
            <span className="mini-ticket__bars" />
          </div>
        </Link>

        <Link to="/creativo" className="tile b-create" data-reveal data-delay="0.05">
          <p className="tile__kicker">Creativo · esta semana</p>
          <h3 className="tile__title tile__title--sm">{prompt.title}</h3>
          <p className="tile__text mono">{prompt.ref}</p>
        </Link>

        <Link to="/recordatorios" className="tile b-remind" data-reveal data-delay="0.05">
          <p className="tile__kicker">Recordatorios</p>
          <div className="days" aria-hidden="true">
            {WEEKDAYS.map((w) => (
              <span key={w.code} className={activeDays.has(w.code) ? 'day day--on' : 'day'}>
                {w.label}
              </span>
            ))}
          </div>
          <p className="tile__text mono">07:00 · Google Calendar</p>
        </Link>

        <Link to="/linea-del-tiempo" className="tile tile--dark b-time" data-reveal>
          <p className="tile__kicker">Línea del tiempo</p>
          <h3 className="tile__title tile__title--sm">De la creación a Apocalipsis</h3>
          <div className="mini-line" aria-hidden="true">
            {[['2090 a.C.', 'Abraham'], ['1446 a.C.', 'Éxodo'], ['1010 a.C.', 'David'], ['30 d.C.', 'Cruz']].map(([when, what]) => (
              <span key={what} className="mini-line__stop">
                <i />
                <b>{what}</b>
                <small>{when}</small>
              </span>
            ))}
          </div>
        </Link>

        <Link to="/biblia" className="tile tile--paper b-bible" data-reveal data-delay="0.1">
          <p className="tile__kicker">Biblia</p>
          <h3 className="tile__title tile__title--sm">Lector con búsqueda y apuntes</h3>
          <p className="tile__text mono">31.102 versículos</p>
        </Link>
      </div>
    </section>
  )
}

export default function Home() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div ref={ref}>
      <section className="hero-wrap">
        <div className="hero">
          <div className="hero__head">
            <p className="eyebrow rise" style={{ '--i': 0 }}>
              Programa de {CHURCH.name}
            </p>
            <h1 className="hero__title">
              <span className="rise" style={{ '--i': 1 }}>Un café,</span>
              <span className="rise" style={{ '--i': 2 }}>una Biblia,</span>
              <span className="rise hero__accent" style={{ '--i': 3 }}>un año.</span>
            </h1>
          </div>
          <div className="hero__stage">
            <Scene3D allowSpline linkScroll />
            {/* <span className="hero__hint">Arrastra para girar</span> */}
          </div>
          <div className="hero__foot">
            <p className="hero__lede rise" style={{ '--i': 4 }}>
              Lee la Palabra de Dios en 365 días, estudia con cursos y siéntate a la mesa con otros.
            </p>
            <div className="hero__cta rise" style={{ '--i': 5 }}>
              <Link to="/leer" className="btn btn--amber">
                Empezar el plan <Icon name="right" size={18} />
              </Link>
              <Link to="/estudio" className="btn btn--tile">
                Ver cursos
              </Link>
            </div>
            <dl className="hero__receipt rise" style={{ '--i': 6 }}>
              <div><dt>Días</dt><dd>365</dd></div>
              <div><dt>Capítulos</dt><dd>1.189</dd></div>
              <div><dt>Por mesa</dt><dd>5–10</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Today state={state} stats={stats} />
      <Bento state={state} stats={stats} />

      <section className="wrap section" data-reveal>
        <div className="invite">
          <div>
            <p className="eyebrow">Conexión con la iglesia</p>
            <h2 className="h2">Hay un lugar en la mesa</h2>
            <p className="lede">
              El grupo de WhatsApp de Café Estudio es el lugar para avisos, dudas y compañía. Y los domingos, {CHURCH.name} te espera en persona.
            </p>
          </div>
          <div className="invite__actions">
            <a className="btn btn--moss" href={CHURCH.whatsapp} target="_blank" rel="noreferrer">
              <Icon name="chat" size={18} /> Unirme al grupo
            </a>
            <Link className="btn btn--ghost" to="/comunidad">
              Ver horarios y dirección
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
