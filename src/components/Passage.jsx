import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sheet from './Sheet'
import Icon from './Icon'
import { actions, useStore } from '../lib/store'
import { copyText, shareLink, siteUrl } from '../lib/share'
import { bookById } from '../data/books'
import { getChapter, verseRef } from '../lib/bible'

const COLORS = [
  { id: 'amber', label: 'Ámbar' },
  { id: 'moss', label: 'Musgo' },
  { id: 'berry', label: 'Mora' },
]

function VerseSheet({ target, onClose }) {
  const state = useStore()
  if (!target) return null
  const { book, chapter, verse, text } = target
  const ref = verseRef(book, chapter, verse)
  const label = `${bookById(book).name} ${chapter}:${verse}`
  const current = state.highlights[ref]

  return (
    <Sheet open onClose={onClose} title={label}>
      <blockquote className="verse-quote">{text}</blockquote>

      <div className="field">
        <span className="field__label">Resaltar</span>
        <div className="swatches" role="group" aria-label="Color de resaltado">
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`swatch swatch--${c.id}`}
              aria-pressed={current === c.id}
              aria-label={c.label}
              onClick={() => actions.setHighlight(ref, current === c.id ? null : c.id)}
            >
              {current === c.id && <Icon name="check" size={16} />}
            </button>
          ))}
          {current && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => actions.setHighlight(ref, null)}>
              Quitar
            </button>
          )}
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="verse-note">
          Apunte
        </label>
        <textarea
          id="verse-note"
          rows={3}
          placeholder="¿Qué te dice este versículo?"
          value={state.verseNotes[ref] || ''}
          onChange={(e) => actions.setVerseNote(ref, e.target.value)}
        />
      </div>

      <div className="row row--wrap">
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => copyText(`«${text}» (${label})`, 'Versículo copiado')}>
          <Icon name="copy" size={16} /> Copiar
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => shareLink({ title: label, text: `«${text}» (${label})`, url: siteUrl() })}>
          <Icon name="share" size={16} /> Compartir
        </button>
      </div>
    </Sheet>
  )
}

/** Texto bíblico con versículos tocables (resaltar, apuntar, copiar, compartir). */
export default function Passage({ bible, chapters, showHeadings = true, linkHeadings = false }) {
  const state = useStore()
  const [target, setTarget] = useState(null)

  return (
    <div className="passage">
      {chapters.map(({ book, chapter }) => {
        const verses = getChapter(bible, book, chapter)
        const name = bookById(book).name
        if (!verses) return null
        return (
          <section key={`${book}.${chapter}`} className="passage__chapter">
            {showHeadings && (
              <h3 className="passage__heading">
                {linkHeadings ? <Link to={`/biblia/${book}/${chapter}`}>{name} {chapter}</Link> : <>{name} {chapter}</>}
              </h3>
            )}
            <p className="passage__text">
              {verses.map((text, i) => {
                const n = i + 1
                const ref = verseRef(book, chapter, n)
                const color = state.highlights[ref]
                return (
                  <span key={n}>
                    <button
                      type="button"
                      className={`verse ${color ? `verse--${color}` : ''} ${state.verseNotes[ref] ? 'verse--noted' : ''}`}
                      onClick={() => setTarget({ book, chapter, verse: n, text })}
                    >
                      <sup className="verse__n">{n}</sup>
                      {text}
                    </button>{' '}
                  </span>
                )
              })}
            </p>
          </section>
        )
      })}
      <VerseSheet target={target} onClose={() => setTarget(null)} />
    </div>
  )
}
