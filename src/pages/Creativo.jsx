import { useRef, useState } from 'react'
import Icon from '../components/Icon'
import { toast } from '../components/Toast'
import { actions, saveFailed, useStore } from '../lib/store'
import { fileToThumb } from '../lib/img'
import { shortDate, weekNumber } from '../lib/dates'
import { useReveal } from '../lib/motion'
import { FORMATS, PROMPTS } from '../data/creative'

export default function Creativo() {
  const state = useStore()
  const ref = useRef(null)
  useReveal(ref, [state.creations.length])
  const prompt = PROMPTS[weekNumber() % PROMPTS.length]

  const [kind, setKind] = useState(FORMATS[0])
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [img, setImg] = useState(null)
  const [busy, setBusy] = useState(false)
  const [confirmId, setConfirmId] = useState(null)

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    try {
      setImg(await fileToThumb(file))
    } catch {
      toast('No se pudo leer esa imagen. Prueba con un JPG o PNG.')
    }
    setBusy(false)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim() || (!text.trim() && !img)) {
      toast('Ponle un título y escribe algo o sube una imagen.')
      return
    }
    actions.addCreation({ kind, title: title.trim(), text: text.trim(), img, prompt: prompt.title })
    if (saveFailed()) toast('Guardada, pero el navegador no tiene más espacio: borra alguna imagen vieja.')
    else toast('Guardado en tu cuaderno')
    setTitle('')
    setText('')
    setImg(null)
    e.target.reset()
  }

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Creativo</p>
        <h1 className="h1">Responde con las manos</h1>
        <p className="lede">Lo que se entiende con la cabeza se queda más tiempo cuando se escribe, se dibuja o se pinta.</p>
      </header>

      <section className="prompt" data-reveal>
        <p className="eyebrow">Propuesta de esta semana · {prompt.ref}</p>
        <h2 className="prompt__title">{prompt.title}</h2>
        <p className="prompt__text">{prompt.text}</p>
      </section>

      <form className="composer" onSubmit={submit} data-reveal>
        <div className="chips" role="group" aria-label="Formato">
          {FORMATS.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={kind === f} onClick={() => setKind(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="field">
          <label className="field__label" htmlFor="c-titulo">Título</label>
          <input id="c-titulo" type="text" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="c-texto">Texto (opcional si subes una imagen)</label>
          <textarea id="c-texto" rows={5} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="c-img">Imagen (opcional)</label>
          <input id="c-img" type="file" accept="image/*" onChange={onFile} />
          {busy && <p className="muted">Preparando imagen…</p>}
          {img && (
            <div className="composer__preview">
              <img src={img} alt="Vista previa de tu imagen" />
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setImg(null)}>
                Quitar imagen
              </button>
            </div>
          )}
        </div>
        <button type="submit" className="btn btn--primary" disabled={busy}>
          <Icon name="pen" size={18} /> Guardar en mi cuaderno
        </button>
        <p className="muted proto">Tu cuaderno es privado y vive en este dispositivo. Más adelante podrás elegir qué mostrar a la comunidad.</p>
      </form>

      <section className="section section--tight">
        <h2 className="h3" data-reveal>Mi cuaderno</h2>
        {state.creations.length === 0 ? (
          <p className="muted" data-reveal>Todavía no hay nada. La primera entrada es la más difícil y la que más cuenta.</p>
        ) : (
          <ul className="notebook">
            {state.creations.map((c) => (
              <li key={c.id} className="piece" data-reveal>
                {c.img && <img src={c.img} alt={c.title} loading="lazy" />}
                <div className="piece__body">
                  <p className="piece__meta mono">
                    {c.kind} · {shortDate(c.date)}
                    {c.prompt ? ` · ${c.prompt}` : ''}
                  </p>
                  <h3 className="piece__title">{c.title}</h3>
                  {c.text && <p className="piece__text">{c.text}</p>}
                  {confirmId === c.id ? (
                    <div className="row">
                      <button type="button" className="btn btn--danger btn--sm" onClick={() => (actions.removeCreation(c.id), setConfirmId(null))}>
                        Borrar
                      </button>
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmId(null)}>
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button type="button" className="link-arrow" onClick={() => setConfirmId(c.id)}>
                      <Icon name="trash" size={15} /> Borrar
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
