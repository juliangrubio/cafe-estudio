import { useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/Icon'
import { Bar } from '../components/Meters'
import { CATEGORIES, COURSES } from '../data/courses'
import { courseProgress } from '../lib/gamification'
import { useStore } from '../lib/store'
import { useReveal } from '../lib/motion'

export function CourseCard({ course, state, delay = 0 }) {
  const p = courseProgress(state, course)
  const minutes = course.lessons.reduce((n, l) => n + l.minutes, 0)
  const cat = CATEGORIES.find((c) => c.id === course.category)
  return (
    <Link to={`/estudio/${course.id}`} className={`course course--${course.tone}`} data-reveal data-delay={delay}>
      <p className="course__cat">{cat.label}</p>
      <h3 className="course__title">{course.title}</h3>
      <p className="course__blurb">{course.blurb}</p>
      <div className="course__foot">
        <span className="mono">
          {course.lessons.length} lecciones · {minutes} min
        </span>
        {p.complete ? (
          <span className="course__done"><Icon name="check" size={16} /> Terminado</span>
        ) : p.done > 0 ? (
          <Bar value={p.pct} label={`${course.title}: ${p.done} de ${p.total} lecciones`} tone="light" />
        ) : (
          <span className="link-arrow">Empezar <Icon name="right" size={16} /></span>
        )}
      </div>
    </Link>
  )
}

export default function Estudio() {
  const state = useStore()
  const [params, setParams] = useSearchParams()
  const active = params.get('c') || 'todos'
  const ref = useRef(null)
  useReveal(ref, [active])

  const list = useMemo(() => COURSES.filter((c) => active === 'todos' || c.category === active), [active])
  const going = COURSES.filter((c) => {
    const p = courseProgress(state, c)
    return p.done > 0 && !p.complete
  })

  return (
    <div className="wrap page" ref={ref}>
      <header className="page__head">
        <p className="eyebrow">Estudio</p>
        <h1 className="h1">Cursos para sentarse a pensar</h1>
        <p className="lede">Clases en video y audio, lecturas y actividades prácticas. Cada lección trae preguntas para llevar al grupo pequeño.</p>
      </header>

      <div className="seg" role="group" aria-label="Filtrar por categoría">
        {[{ id: 'todos', label: 'Todos' }, ...CATEGORIES].map((c) => (
          <button key={c.id} type="button" className="seg__item" aria-pressed={active === c.id} onClick={() => setParams(c.id === 'todos' ? {} : { c: c.id })}>
            {c.label}
          </button>
        ))}
      </div>
      {active !== 'todos' && <p className="muted seg__note">{CATEGORIES.find((c) => c.id === active)?.note}</p>}

      {going.length > 0 && active === 'todos' && (
        <section className="section section--tight">
          <h2 className="h4">Continúa donde lo dejaste</h2>
          <div className="courses courses--row">
            {going.map((c, i) => (
              <CourseCard key={c.id} course={c} state={state} delay={i * 0.05} />
            ))}
          </div>
        </section>
      )}

      <section className="section section--tight">
        {going.length > 0 && active === 'todos' && <h2 className="h4">Todos los cursos</h2>}
        <div className="courses">
          {list.map((c, i) => (
            <CourseCard key={c.id} course={c} state={state} delay={(i % 3) * 0.05} />
          ))}
        </div>
      </section>
    </div>
  )
}
