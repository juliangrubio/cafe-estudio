// Rutas de aprendizaje: secuencias de pasos que mezclan lectura, cursos, creatividad y comunidad.
// Tipos de paso:
//   { type: 'course', course }          → curso terminado
//   { type: 'days', from, to }          → días del plan leídos
//   { type: 'book', book }              → todos los días que tocan ese libro
//   { type: 'creative', count }         → entradas en el cuaderno creativo
//   { type: 'group' }                   → unirse a un grupo pequeño

export const PATHS = [
  {
    id: 'primeros-pasos',
    title: 'Primeros pasos',
    blurb: 'Para quien empieza: aprender a leer, orar y no hacerlo solo.',
    steps: [
      { type: 'course', course: 'leer-biblia', title: 'Aprende a leer la Biblia', note: 'Cuatro lecciones cortas.' },
      { type: 'days', from: 1, to: 7, title: 'Tu primera semana', note: 'Génesis: cómo empieza todo.' },
      { type: 'course', course: 'orar', title: 'Orar con la Biblia', note: 'Los Salmos como guía.' },
      { type: 'creative', count: 1, title: 'Escribe o dibuja lo aprendido', note: 'Una sola entrada basta.' },
      { type: 'group', title: 'Siéntate a una mesa', note: 'Únete a un grupo pequeño.' },
    ],
  },
  {
    id: 'conocer-a-jesus',
    title: 'Conocer a Jesús',
    blurb: 'Dos Evangelios, una pregunta sobre identidad y algo hecho con tus manos.',
    steps: [
      { type: 'book', book: 'mt', title: 'Lee Mateo', note: 'El Rey y su reino.' },
      { type: 'course', course: 'identidad', title: 'Quién soy según Dios', note: 'Identidad en Cristo.' },
      { type: 'book', book: 'jo', title: 'Lee Juan', note: 'El Verbo hecho carne.' },
      { type: 'creative', count: 2, title: 'Responde con arte', note: 'Dos entradas en tu cuaderno.' },
    ],
  },
  {
    id: 'servir',
    title: 'Servir y guiar',
    blurb: 'Para quienes quieren cuidar a otros: equipo, grupos y el libro de Hechos.',
    steps: [
      { type: 'course', course: 'servir', title: 'Servir en equipo', note: 'Tres lecciones.' },
      { type: 'book', book: 'act', title: 'Lee Hechos', note: 'La iglesia en movimiento.' },
      { type: 'course', course: 'grupo-pequeno', title: 'Guiar un grupo pequeño', note: 'Preguntar, escuchar, cuidar.' },
      { type: 'group', title: 'Sé parte de un grupo', note: 'Antes de guiar, participa.' },
    ],
  },
]

export const pathById = (id) => PATHS.find((p) => p.id === id)
