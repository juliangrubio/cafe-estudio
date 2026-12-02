import { useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import { Ring } from '../components/Meters'
import { CATEGORIES, LESSON_TYPES, courseById } from '../data/courses'
import { courseProgress } from '../lib/gamification'
import { useStore } from '../lib/store'
import { useReveal } from '../lib/motion'
import NotFound from './NotFound'

export default function Curso() {
  const { id } = useParams()
  const course = courseById(id)
  const state = useStore()
  const ref = useRef(null)
  useReveal(ref)
  const p = useMemo(() => (course ? courseProgress(state, course) : null), [state, course])
  if (!course) return <NotFound />

  const done = new Set(state.lessonsDone[course.id] || [])
  const firstOpen = course.lessons.findIndex((_, i) => !done.has(i + 1))
  const cat = CATEGORIES.find((c) => c.id === course.category)
  const minutes = course.lessons.reduce((n, l) => n + l.minutes, 0)

  return (
    <div className="wrap page" ref={ref}>
      <Link to="/estudio" className="link-arrow link-arrow--back">
        <Icon name="left" size={16} /> Estudio
      </Link>

      <header className={`course-head course-head--${course.tone}`}>
        <div>
          <p className="course__cat">{cat.label}</p>
          <h1 className="h1">{course.title}</h1>
          <p className="lede">{course.blurb}</p>
          <p className="mono course-head__meta">
            {course.teacher} · {course.lessons.length} lecciones · {minutes} min
          </p>
          <p className="course-head__sample">Curso de ejemplo: el contenido definitivo lo carga el equipo en src/data/courses.js.</p>
        </div>
        <Ring value={p.pct} size={104} stroke={9} tone="light" label={`${p.done} de ${p.total} lecciones`}>
          <strong className="mono">{p.done}/{p.total}</strong>
        </Ring>
      </header>

      {p.complete && (
        <section className="tile tile--amber cert-cta" data-reveal>
          <div>
            <p className="tile__kicker">Curso terminado</p>
            <h2 className="tile__title tile__title--sm">Tu certificado está listo</h2>
          </div>
          <Link to={`/certificados?c=course:${course.id}`} className="btn btn--tile">
            <Icon name="award" size={18} /> Obtener certificado
          </Link>
        </section>
      )}

      <ol className="lessons">
        {course.lessons.map((l, i) => {
          const t = LESSON_TYPES[l.type]
          const isDone = done.has(i + 1)
          return (
            <li key={l.title} data-reveal>
              <Link to={`/estudio/${course.id}/${i + 1}`} className={`lesson ${isDone ? 'is-done' : ''} ${i === firstOpen ? 'is-next' : ''}`}>
                <span className="lesson__n mono">{isDone ? <Icon name="check" size={16} /> : i + 1}</span>
                <span className="lesson__body">
                  <strong>{l.title}</strong>
                  <small>
                    <Icon name={t.icon} size={14} /> {t.label} · {l.minutes} min
                  </small>
                </span>
                <Icon name="right" size={18} />
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
