import { useMemo, useRef, useState } from 'react'
import Icon from '../components/Icon'
import { RESOURCES, RESOURCE_TYPES } from '../data/resources'
import { useReveal } from '../lib/motion'

const TYPE_ICON = { Guía: 'file', Audio: 'headphones', Video: 'play', Plantilla: 'pen', Enlace: 'out' }
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function Recursos() {
  const [type, setType] = useState('Todos')
  const [q, setQ] = useState('')
  const ref = useRef(null)
  useReveal(ref, [type, q])

  const list = useMemo(() => {
    const needle = fold(q.trim())
    return RESOURCES.filter((r) => (type === 'Todos' || r.type === type) && (!needle || fold(`${r.title} ${r.text}`).includes(needle)))
  }, [type, q])

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Recursos</p>
        <h1 className="h1">Todo lo que se usa en la mesa</h1>
        <p className="lede">Guías, audios, plantillas e imágenes para imprimir, escuchar o compartir con tu grupo.</p>
      </header>

      <form className="searchbar" role="search" onSubmit={(e) => e.preventDefault()}>
        <Icon name="search" />
        <label htmlFor="rec-q" className="sr-only">Buscar recursos</label>
        <input id="rec-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar una guía, un audio…" autoComplete="off" />
      </form>

      <div className="chips" role="group" aria-label="Tipo de recurso">
        {['Todos', ...RESOURCE_TYPES].map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={type === t} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>

      <ul className="resources" aria-live="polite">
        {list.length === 0 && <li className="muted">No hay recursos con ese filtro.</li>}
        {list.map((r) => (
          <li key={r.id} className="resource" data-reveal>
            <span className="resource__icon">
              <Icon name={TYPE_ICON[r.type]} size={22} />
            </span>
            <div className="resource__body">
              <p className="resource__type mono">{r.type}</p>
              <h3 className="resource__title">{r.title}</h3>
              <p className="muted">{r.text}</p>
            </div>
            {r.url ? (
              <a className="btn btn--ghost btn--sm" href={r.url} target="_blank" rel="noreferrer">
                Abrir <Icon name="out" size={16} />
              </a>
            ) : (
              <span className="tag">Próximamente</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
