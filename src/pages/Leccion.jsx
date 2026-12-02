import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon'
import { toast } from '../components/Toast'
import { LESSON_TYPES, courseById } from '../data/courses'
import { actions, useStore } from '../lib/store'
import { courseProgress } from '../lib/gamification'
import { useReveal } from '../lib/motion'
import NotFound from './NotFound'

function Media({ lesson }) {
  if (lesson.type === 'video') {
    return lesson.video ? (
      <div className="media media--video">
        <iframe
          title={lesson.title}
          src={`https://www.youtube-nocookie.com/embed/${lesson.video}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    ) : (
      <div className="media media--empty">
        <Icon name="play" size={34} />
        <p>El video de esta clase se publicará aquí.</p>
      </div>
    )
  }
  if (lesson.type === 'audio') {
    return lesson.audio ? (
      <div className="media media--audio">
        <audio controls preload="none" src={lesson.audio} />
      </div>
    ) : (
      <div className="media media--empty">
        <Icon name="headphones" size={34} />
        <p>El audio de esta clase se publicará aquí.</p>
      </div>
    )
  }
  return null
}

export default function Leccion() {
  const { id, n: nParam } = useParams()
  const course = courseById(id)
  const n = Number(nParam)
  const state = useStore()
  const ref = useRef(null)
  useReveal(ref, [id, n])
  const lesson = course?.lessons[n - 1]
  if (!course || !lesson) return <NotFound />

  const type = LESSON_TYPES[lesson.type]
  const done = (state.lessonsDone[course.id] || []).includes(n)
  const hasNext = n < course.lessons.length

  const toggle = () => {
    actions.toggleLesson(course.id, n)
    if (!done) {
      const fresh = courseProgress({ ...state, lessonsDone: { ...state.lessonsDone, [course.id]: [...(state.lessonsDone[course.id] || []), n] } }, course)
      toast(fresh.complete ? 'Curso terminado. Tu certificado te espera.' : 'Lección completada')
    }
  }

  return (
    <div className="wrap page" ref={ref}>
      <Link to={`/estudio/${course.id}`} className="link-arrow link-arrow--back">
        <Icon name="left" size={16} /> {course.title}
      </Link>

      <header className="page__head">
        <p className="eyebrow">
          Lección {n} de {course.lessons.length} · {type.label} · {lesson.minutes} min
        </p>
        <h1 className="h1">{lesson.title}</h1>
      </header>

      <Media lesson={lesson} />

      <div className="prose" data-reveal>
        {lesson.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <section className="panel panel--activity" data-reveal>
        <p className="eyebrow">Actividad práctica</p>
        <p>{lesson.activity}</p>
      </section>

      <section className="panel" data-reveal>
        <p className="eyebrow">Para conversar en el grupo</p>
        <ul className="plain-list">
          {lesson.group.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <Link to="/comunidad" className="link-arrow">
          Encontrar un grupo <Icon name="right" size={16} />
        </Link>
      </section>

      <div className="lesson-foot">
        <button type="button" className={`btn ${done ? 'btn--done' : 'btn--moss'}`} onClick={toggle} aria-pressed={done}>
          <Icon name="check" size={18} /> {done ? 'Completada. Toca para desmarcar' : 'Marcar como completada'}
        </button>
        <div className="row">
          {n > 1 && (
            <Link to={`/estudio/${course.id}/${n - 1}`} className="btn btn--ghost btn--sm">
              <Icon name="left" size={16} /> Anterior
            </Link>
          )}
          {hasNext ? (
            <Link to={`/estudio/${course.id}/${n + 1}`} className="btn btn--primary btn--sm">
              Siguiente <Icon name="right" size={16} />
            </Link>
          ) : (
            <Link to={`/estudio/${course.id}`} className="btn btn--primary btn--sm">
              Volver al curso
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
