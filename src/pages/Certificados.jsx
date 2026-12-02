import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import { Bar } from '../components/Meters'
import { toast } from '../components/Toast'
import { actions, getState, useStore } from '../lib/store'
import { computeStats, courseProgress } from '../lib/gamification'
import { COURSES } from '../data/courses'
import { drawCertificate } from '../lib/certificate'
import { canvasToBlob, downloadBlob, shareImage } from '../lib/share'
import { todayISO } from '../lib/dates'
import { useReveal } from '../lib/motion'

function buildItems(state, stats) {
  const plan = {
    key: 'plan',
    kicker: 'Lectura de la Biblia en un año',
    title: 'por leer la Biblia completa, de Génesis a Apocalipsis, en el programa Café Estudio.',
    label: 'La Biblia en un año',
    pct: stats.readCount / 365,
    detail: `${stats.readCount} de 365 días`,
    ready: stats.readCount >= 365,
    to: '/leer',
  }
  const courses = COURSES.map((c) => {
    const p = courseProgress(state, c)
    return {
      key: `course:${c.id}`,
      kicker: 'Curso completado',
      title: `por completar el curso «${c.title}» en el programa Café Estudio.`,
      label: c.title,
      pct: p.pct,
      detail: `${p.done} de ${p.total} lecciones`,
      ready: p.complete,
      to: `/estudio/${c.id}`,
    }
  })
  return [plan, ...courses]
}

function Preview({ item, state }) {
  const canvasRef = useRef(null)
  const issued = state.certs[item.key]
  const [name, setName] = useState(issued?.name || state.name || '')
  const code = issued?.code || 'CE-0000-XXXXX'
  const date = issued?.date || todayISO()

  useEffect(() => {
    drawCertificate(canvasRef.current, { kicker: item.kicker, title: item.title, name: name.trim(), date, code })
  }, [item, name, date, code])

  const save = async (mode) => {
    if (!name.trim()) {
      toast('Escribe el nombre que irá en el certificado.')
      return
    }
    actions.issueCert(item.key, name.trim())
    // El código definitivo se genera al emitir; esperamos al siguiente ciclo para dibujarlo.
    await new Promise((r) => setTimeout(r, 60))
    const fresh = getState().certs[item.key]
    await drawCertificate(canvasRef.current, { kicker: item.kicker, title: item.title, name: name.trim(), date: fresh.date, code: fresh.code })
    const blob = await canvasToBlob(canvasRef.current)
    const file = `certificado-${item.key.replace(':', '-')}.png`
    if (mode === 'share') await shareImage(blob, file, `Terminé: ${item.label} en Café Estudio.`)
    else downloadBlob(blob, file)
  }

  return (
    <section className="cert-preview">
      <div className="field">
        <label className="field__label" htmlFor="cert-nombre">Nombre en el certificado</label>
        <input id="cert-nombre" type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </div>
      <canvas ref={canvasRef} className="cert-preview__canvas" role="img" aria-label={`Vista previa del certificado: ${item.label}`} />
      <div className="row row--wrap">
        <button type="button" className="btn btn--primary" onClick={() => save('download')}>
          <Icon name="download" size={18} /> {issued ? 'Descargar de nuevo' : 'Emitir y descargar'}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => save('share')}>
          <Icon name="share" size={18} /> Compartir
        </button>
      </div>
    </section>
  )
}

export default function Certificados() {
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const items = useMemo(() => buildItems(state, stats), [state, stats])
  const [params, setParams] = useSearchParams()
  const selected = items.find((i) => i.key === params.get('c') && i.ready)
  const ref = useRef(null)
  useReveal(ref)

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Certificados</p>
        <h1 className="h1">Lo que ya completaste</h1>
        <p className="lede">Cada curso terminado y el año completo de lectura dan un certificado en forma de ticket, listo para descargar o compartir.</p>
      </header>

      <ul className="certs">
        {items.map((it) => {
          const issued = state.certs[it.key]
          const open = selected?.key === it.key
          return (
            <li key={it.key} className={`cert ${it.ready ? 'is-ready' : 'is-locked'} ${open ? 'is-open' : ''}`} data-reveal>
              <div className="cert__row">
                <span className="cert__icon">
                  <Icon name={it.ready ? 'award' : 'lock'} size={22} />
                </span>
                <div className="cert__body">
                  <h2 className="cert__title">{it.label}</h2>
                  {it.ready ? (
                    <p className="muted mono">{issued ? `Emitido · ${issued.code}` : 'Listo para emitir'}</p>
                  ) : (
                    <>
                      <Bar value={it.pct} label={`${it.label}: ${it.detail}`} />
                      <p className="muted mono">{it.detail}</p>
                    </>
                  )}
                </div>
                {it.ready ? (
                  <button type="button" className="btn btn--moss btn--sm" onClick={() => setParams(open ? {} : { c: it.key })} aria-expanded={open}>
                    {open ? 'Cerrar' : issued ? 'Ver' : 'Obtener'}
                  </button>
                ) : (
                  <Link to={it.to} className="btn btn--ghost btn--sm">
                    Continuar
                  </Link>
                )}
              </div>
              {open && <Preview item={it} state={state} />}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
