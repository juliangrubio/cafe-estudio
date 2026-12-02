import { Link } from 'react-router-dom'
import Bean from './Bean'
import { beanState } from '../lib/gamification'
import { PLAN, PLAN_MONTHS } from '../lib/plan'

const STATE_LABEL = {
  roast: 'leído a tiempo',
  light: 'leído con atraso',
  green: 'pendiente',
  today: 'hoy',
  future: 'por venir',
}

/** Los 365 días como granos de café. `compact` los muestra como un campo sin enlaces. */
export default function BeanMap({ state, stats, compact = false, size = 26 }) {
  if (compact) {
    return (
      <div className="beans beans--compact" role="img" aria-label={`${stats.readCount} de 365 días leídos`} style={{ '--bean': `${size}px` }}>
        {PLAN.map((d) => (
          <Bean key={d.day} state={beanState(state, d.day, stats)} size={size} />
        ))}
      </div>
    )
  }

  return (
    <div className="bean-map">
      {PLAN_MONTHS.map((m) => {
        const days = PLAN.slice(m.from - 1, m.to)
        const done = days.filter((d) => state.readDays[d.day]).length
        return (
          <section key={m.index} className="bean-month" aria-label={`Mes ${m.index}`}>
            <header className="bean-month__head">
              <span className="eyebrow">Mes {m.index}</span>
              <span className="bean-month__books">{m.label}</span>
              <span className="bean-month__count">
                {done}/{days.length}
              </span>
            </header>
            <div className="beans">
              {days.map((d) => {
                const st = beanState(state, d.day, stats)
                return (
                  <Link
                    key={d.day}
                    to={`/leer/${d.day}`}
                    className={`bean-link bean-link--${st}`}
                    aria-label={`Día ${d.day}, ${d.label}: ${STATE_LABEL[st]}`}
                    title={`Día ${d.day} · ${d.label}`}
                  >
                    <Bean state={st} size={size} />
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function BeanLegend() {
  return (
    <ul className="bean-legend">
      {['roast', 'light', 'green', 'today'].map((s) => (
        <li key={s}>
          <Bean state={s} size={20} />
          <span>{{ roast: 'A tiempo', light: 'Con atraso', green: 'Pendiente', today: 'Hoy' }[s]}</span>
        </li>
      ))}
    </ul>
  )
}
