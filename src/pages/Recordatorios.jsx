import { useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { toast } from '../components/Toast'
import { actions, useStore } from '../lib/store'
import { WEEKDAYS, googleCalendarUrl, icsFile } from '../lib/calendar'
import { downloadBlob, siteUrl } from '../lib/share'
import { useReveal } from '../lib/motion'

const KINDS = {
  lectura: { label: 'Lectura del día', title: 'Café Estudio: lectura del día', details: 'Un café y la lectura de hoy del plan de 365 días.', time: '07:00', minutes: 15, days: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] },
  estudio: { label: 'Estudio de un curso', title: 'Café Estudio: lección del curso', details: 'Una lección de tu curso y su actividad práctica.', time: '20:30', minutes: 25, days: ['TU', 'TH'] },
  grupo: { label: 'Mi grupo pequeño', title: 'Café Estudio: mi grupo pequeño', details: 'Llevar las preguntas de la semana y la lectura leída.', time: '20:00', minutes: 90, days: ['MO'] },
  oracion: { label: 'Oración', title: 'Café Estudio: tiempo de oración', details: 'Diez minutos para hablar con Dios, con el cuaderno a mano.', time: '06:45', minutes: 10, days: ['MO', 'TU', 'WE', 'TH', 'FR'] },
}

export default function Recordatorios() {
  const state = useStore()
  const ref = useRef(null)
  useReveal(ref)
  const saved = state.reminder
  const [kind, setKind] = useState(saved?.kind || 'lectura')
  const [time, setTime] = useState(saved?.time || KINDS.lectura.time)
  const [minutes, setMinutes] = useState(saved?.minutes || KINDS.lectura.minutes)
  const [days, setDays] = useState(saved?.days || KINDS.lectura.days)

  const base = KINDS[kind]
  const event = useMemo(
    () => ({ title: base.title, details: `${base.details}\n${siteUrl()}`, time, minutes: Number(minutes), days }),
    [base, time, minutes, days],
  )
  const valid = days.length > 0 && /^\d{2}:\d{2}$/.test(time)

  const pick = (k) => {
    setKind(k)
    setTime(KINDS[k].time)
    setMinutes(KINDS[k].minutes)
    setDays(KINDS[k].days)
  }
  const toggleDay = (code) => setDays((d) => (d.includes(code) ? d.filter((x) => x !== code) : [...d, code]))
  const remember = () => actions.setReminder({ kind, time, minutes: Number(minutes), days })

  const summary = days.length === 7 ? 'todos los días' : days.map((c) => WEEKDAYS.find((w) => w.code === c).long.toLowerCase()).join(', ')

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Recordatorios</p>
        <h1 className="h1">Que el hábito tenga hora</h1>
        <p className="lede">Se termina lo que tiene un lugar en la agenda. Crea un evento repetido y tu calendario te avisa.</p>
      </header>

      <div className="remind">
        <form className="remind__form" onSubmit={(e) => e.preventDefault()} data-reveal>
          <fieldset className="field">
            <legend className="field__label">¿Qué quieres recordar?</legend>
            <div className="chips">
              {Object.entries(KINDS).map(([k, v]) => (
                <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => pick(k)}>
                  {v.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend className="field__label">Días</legend>
            <div className="weekdays">
              {WEEKDAYS.map((w) => (
                <button key={w.code} type="button" className="weekday" aria-pressed={days.includes(w.code)} aria-label={w.long} onClick={() => toggleDay(w.code)}>
                  {w.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="field-row">
            <div className="field">
              <label className="field__label" htmlFor="rec-hora">Hora</label>
              <input id="rec-hora" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="rec-dur">Duración</label>
              <select id="rec-dur" value={minutes} onChange={(e) => setMinutes(e.target.value)}>
                {[10, 15, 25, 45, 60, 90].map((m) => (
                  <option key={m} value={m}>{m} minutos</option>
                ))}
              </select>
            </div>
          </div>
        </form>

        <aside className="tile tile--dark remind__card" data-reveal data-delay="0.05">
          <p className="tile__kicker">Tu recordatorio</p>
          <h2 className="tile__title tile__title--sm">{base.title}</h2>
          <p className="tile__text mono">
            {valid ? `${summary} · ${time}` : 'Elige al menos un día'}
          </p>
          <div className="stack">
            <a
              className={`btn btn--amber ${valid ? '' : 'is-disabled'}`}
              href={valid ? googleCalendarUrl(event) : undefined}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!valid}
              onClick={(e) => (valid ? remember() : e.preventDefault())}
            >
              <Icon name="calendar" size={18} /> Agregar a Google Calendar
            </a>
            <button
              type="button"
              className="btn btn--tile"
              disabled={!valid}
              onClick={() => (remember(), downloadBlob(icsFile(event), 'cafe-estudio.ics'), toast('Archivo descargado. Ábrelo para agregarlo a tu calendario.'))}
            >
              <Icon name="download" size={18} /> Descargar archivo .ics
            </button>
          </div>
          <p className="tile__note">El archivo .ics sirve para Apple Calendar, Outlook y también para Google.</p>
        </aside>
      </div>

      <section className="tips" data-reveal>
        <h2 className="h4">Para que dure</h2>
        <ul className="plain-list">
          <li>Pégalo a algo que ya haces: «cuando sirvo el primer café, abro la lectura».</li>
          <li>Empieza con 10 minutos. Es mejor que una hora que se abandona.</li>
          <li>Si un día falla, retoma al siguiente. El plan espera.</li>
        </ul>
      </section>
    </div>
  )
}
