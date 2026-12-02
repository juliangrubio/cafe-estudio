import { useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import Sheet from '../components/Sheet'
import ShareProgress from '../components/ShareProgress'
import { toast } from '../components/Toast'
import { actions, useStore } from '../lib/store'
import { computeStats } from '../lib/gamification'
import { shortDate } from '../lib/dates'
import { useReveal } from '../lib/motion'
import { CHURCH, BACKEND_CONNECTED } from '../data/church'
import { GROUPS, GROUP_MAX, GROUP_MIN } from '../data/groups'

function GroupCard({ group, joined }) {
  const members = group.members + (joined ? 1 : 0)
  const full = group.members >= GROUP_MAX && !joined
  const missing = Math.max(0, GROUP_MIN - members)
  return (
    <article className={`group ${joined ? 'is-joined' : ''}`} data-reveal>
      <header>
        <h3 className="group__name">{group.name}</h3>
        <p className="muted">{group.topic}</p>
      </header>
      <ul className="group__meta mono">
        <li><Icon name="calendar" size={15} /> {group.when}</li>
        <li><Icon name="pin" size={15} /> {group.mode} · {group.place}</li>
      </ul>
      <div className="seats" role="img" aria-label={`${members} de ${GROUP_MAX} lugares ocupados`}>
        {Array.from({ length: GROUP_MAX }, (_, i) => (
          <span key={i} className={i < members ? (i === members - 1 && joined ? 'seat seat--me' : 'seat seat--taken') : 'seat'} />
        ))}
      </div>
      <p className="group__state mono">
        {full ? 'Completo' : missing > 0 ? `Faltan ${missing} para empezar` : `${GROUP_MAX - members} lugares libres`}
      </p>
      {joined ? (
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => (actions.leaveGroup(group.id), toast('Saliste del grupo'))}>
          Dejar mi lugar
        </button>
      ) : (
        <button type="button" className="btn btn--moss btn--sm" disabled={full} onClick={() => (actions.joinGroup(group.id), toast(`Te uniste a ${group.name}`))}>
          {full ? 'Sin lugares' : 'Unirme'}
        </button>
      )}
    </article>
  )
}

function Inbox({ state }) {
  const [to, setTo] = useState(CHURCH.inboxTargets[0])
  const [text, setText] = useState('')

  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    actions.sendMessage(to, text.trim())
    setText('')
    toast('Mensaje enviado en privado')
  }

  return (
    <div className="inbox">
      <form className="inbox__form" onSubmit={send}>
        <div className="field">
          <label className="field__label" htmlFor="buzon-para">Para</label>
          <select id="buzon-para" value={to} onChange={(e) => setTo(e.target.value)}>
            {CHURCH.inboxTargets.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="buzon-texto">Tu mensaje</label>
          <textarea id="buzon-texto" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Una duda, una oración o algo que no quieres decir en grupo." required />
        </div>
        <button type="submit" className="btn btn--primary">
          <Icon name="mail" size={18} /> Enviar en privado
        </button>
        {!BACKEND_CONNECTED && (
          <p className="muted proto">Versión de prueba: el mensaje queda guardado en este dispositivo y todavía no llega a nadie.</p>
        )}
      </form>

      <ul className="threads">
        {state.inbox.length === 0 && <li className="muted">Aquí aparecerán tus conversaciones privadas y sus respuestas.</li>}
        {state.inbox.map((m) => (
          <li key={m.id} className="thread">
            <div className="msg msg--me">
              <p className="msg__meta mono">Tú → {m.to} · {shortDate(m.date)}</p>
              <p>{m.text}</p>
            </div>
            {m.replies.map((r, i) => (
              <div key={i} className="msg msg--them">
                <p className="msg__meta mono">{r.from} · {shortDate(r.date)}</p>
                <p>{r.text}</p>
              </div>
            ))}
            <button type="button" className="link-arrow thread__del" onClick={() => actions.deleteMessage(m.id)}>
              Borrar conversación
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Comunidad() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const ref = useRef(null)
  useReveal(ref)
  const [share, setShare] = useState(false)

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CHURCH.mapsQuery)}`

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Comunidad</p>
        <h1 className="h1">Nadie lee solo</h1>
        <p className="lede">Mesas pequeñas para conversar lo que se lee, un buzón privado para lo delicado y el grupo de todos en WhatsApp.</p>
        <a className="btn btn--moss" href={CHURCH.whatsapp} target="_blank" rel="noreferrer">
          <Icon name="chat" size={18} /> Entrar al grupo de WhatsApp
        </a>
      </header>

      <section className="section section--tight" aria-labelledby="grupos">
        <header className="section__head" data-reveal>
          <h2 className="h2" id="grupos">Grupos pequeños</h2>
          <p className="muted">De 5 a 10 personas. Se junta cada semana para profundizar en las preguntas del material.</p>
        </header>
        <div className="groups">
          {GROUPS.map((g) => (
            <GroupCard key={g.id} group={g} joined={state.groups.includes(g.id)} />
          ))}
        </div>
        <p className="muted proto">Grupos de ejemplo. Los reales se cargan en src/data/groups.js.</p>
      </section>

      <section className="section section--tight" aria-labelledby="buzon">
        <header className="section__head" data-reveal>
          <h2 className="h2" id="buzon">Buzón privado</h2>
          <p className="muted">Los mensajes llegan solo al equipo pastoral y la respuesta vuelve en privado.</p>
        </header>
        <div data-reveal>
          <Inbox state={state} />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="iglesia">
        <div className="church" data-reveal>
          <div>
            <p className="eyebrow">Conexión con la iglesia local</p>
            <h2 className="h2" id="iglesia">{CHURCH.name}</h2>
            {CHURCH.address && (
              <p className="church__addr">
                <Icon name="pin" size={18} /> {CHURCH.address}
              </p>
            )}
            <div className="row row--wrap">
              <a className="btn btn--ghost btn--sm" href={mapUrl} target="_blank" rel="noreferrer">
                Cómo llegar <Icon name="out" size={16} />
              </a>
              {CHURCH.instagram && (
                <a className="btn btn--ghost btn--sm" href={CHURCH.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              )}
            </div>
            {(CHURCH.email || CHURCH.phone) && (
              <p className="muted church__contact mono">{[CHURCH.email, CHURCH.phone].filter(Boolean).join(' · ')}</p>
            )}
          </div>
          <ul className="schedule">
            {CHURCH.schedule.map((s) => (
              <li key={s.day + s.time}>
                <span className="schedule__day">{s.day}</span>
                <span className="schedule__time mono">{s.time}</span>
                <span>{s.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" data-reveal>
        <div className="tile tile--amber share-cta">
          <div>
            <p className="tile__kicker">Compartir</p>
            <h2 className="tile__title tile__title--sm">Cuéntale a alguien cómo vas</h2>
          </div>
          <button type="button" className="btn btn--tile" onClick={() => setShare(true)}>
            <Icon name="share" size={18} /> Crear tarjeta
          </button>
        </div>
      </section>

      <Sheet open={share} onClose={() => setShare(false)} title="Tu tarjeta de progreso" wide>
        <ShareProgress state={state} stats={stats} />
      </Sheet>
    </div>
  )
}
