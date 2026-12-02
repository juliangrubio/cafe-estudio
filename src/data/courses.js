// CONTENIDO DE MUESTRA. Reemplaza estos cursos con el material real del programa.
// Cada lección puede llevar `video` (id de YouTube) o `audio` (URL a un .mp3).
// Si no hay medio, la pantalla muestra un espacio reservado.

export const CATEGORIES = [
  { id: 'devocion', label: 'Devoción', note: 'Tiempo a solas con Dios' },
  { id: 'ministerial', label: 'Ministerial', note: 'Para servir y guiar' },
  { id: 'personal', label: 'Personal', note: 'Para la vida de todos los días' },
]

export const LESSON_TYPES = {
  video: { label: 'Clase en video', icon: 'play' },
  audio: { label: 'Clase en audio', icon: 'headphones' },
  lectura: { label: 'Lectura', icon: 'file' },
  actividad: { label: 'Actividad práctica', icon: 'pen' },
}

export const COURSES = [
  {
    id: 'leer-biblia',
    title: 'Cómo leer la Biblia sin perderse',
    category: 'devocion',
    tone: 'moss',
    teacher: 'Equipo de Café Estudio',
    blurb: 'Un método sencillo para abrir cualquier libro de la Biblia y entender lo que dice antes de preguntar qué hacer con eso.',
    lessons: [
      {
        title: 'Una biblioteca, no un libro',
        type: 'video',
        minutes: 12,
        body: [
          'La Biblia reúne sesenta y seis libros escritos durante unos mil quinientos años: relatos, leyes, poemas, cartas y visiones. Leerla como si fuera una sola novela lleva a confusiones. Leerla como una biblioteca ayuda a preguntar primero qué tipo de texto tenemos delante.',
          'Aun así hay una sola historia: Dios crea, el ser humano se aparta y Dios obra para rescatarlo. Cada libro aporta una escena de esa historia.',
        ],
        activity: 'Abre tu Biblia en el índice y marca con un color cada género: ley, historia, poesía, profetas, evangelios, cartas. Anota cuántos libros hay de cada uno.',
        group: ['¿Qué libro de la Biblia te resulta más familiar y cuál más extraño?', '¿Qué cambia cuando piensas la Biblia como una biblioteca?'],
      },
      {
        title: 'El género importa',
        type: 'lectura',
        minutes: 8,
        body: [
          'No leemos igual un poema que un contrato. Un salmo usa imágenes y emociones; una carta argumenta; un relato muestra sin explicar. Antes de leer, pregunta qué es lo que tienes entre manos.',
          'La introducción que ves en cada día del plan de lectura te dice el género y una pista para leerlo bien.',
        ],
        activity: 'Elige un salmo, un capítulo de un Evangelio y un capítulo de una carta. Escribe en una frase qué hace distinto a cada uno.',
        group: ['¿Qué error se comete al leer un proverbio como una promesa?', '¿Qué género te cuesta más y por qué?'],
      },
      {
        title: 'Observar, interpretar, aplicar',
        type: 'audio',
        minutes: 15,
        body: [
          'Observar es contestar qué dice el texto: quién, qué, dónde, cuándo, por qué. Interpretar es preguntar qué significó para los primeros lectores y qué significa hoy. Aplicar es decidir una respuesta concreta.',
          'El orden importa. Si saltamos a aplicar sin observar, terminamos haciendo que el texto diga lo que ya pensábamos.',
        ],
        activity: 'Con el pasaje de hoy del plan, responde las tres preguntas de la lectura y compártelas con alguien.',
        group: ['¿En cuál de los tres pasos tiendes a apurarte?', 'Comparte una observación que otro del grupo no había notado.'],
      },
      {
        title: 'De la hoja a la vida',
        type: 'actividad',
        minutes: 10,
        body: [
          'Una buena aplicación es pequeña, concreta y para esta semana. «Ser más amoroso» no se puede hacer hoy; «llamar a mi hermano antes del viernes» sí.',
          'Si no sabes cómo aplicar un texto, convierte lo que aprendiste de Dios en una oración. Orar lo leído también es aplicarlo.',
        ],
        activity: 'Escribe una aplicación de una frase con verbo, persona y día. Pégala donde la veas.',
        group: ['¿Qué aplicación de la semana pasada pudiste cumplir? ¿Cuál no?'],
      },
    ],
  },
  {
    id: 'orar',
    title: 'Orar con la Biblia en la mano',
    category: 'devocion',
    tone: 'amber',
    teacher: 'Equipo de Café Estudio',
    blurb: 'Cuatro encuentros para aprender a conversar con Dios usando las palabras de los Salmos y un cuaderno.',
    lessons: [
      {
        title: 'Por qué oramos',
        type: 'video',
        minutes: 10,
        body: [
          'Orar no es informar a Dios de algo que no sabe, ni convencerlo. Es hablar con quien ya nos escucha. Jesús enseñó a orar empezando por «Padre»: la oración nace de una relación.',
        ],
        activity: 'Durante tres minutos, di en voz alta a Dios cómo llegas hoy, sin arreglar las palabras.',
        group: ['¿Cómo aprendiste a orar?', '¿Qué te frena cuando quieres orar?'],
      },
      {
        title: 'Orar los Salmos',
        type: 'lectura',
        minutes: 9,
        body: [
          'Los Salmos son el libro de oraciones de la Biblia. Hay salmos de alegría, de enojo, de culpa y de silencio. Orarlos significa prestarles tu voz cuando no encuentras palabras.',
          'Prueba así: lee un versículo despacio, detente, y dilo a Dios con tus palabras antes de pasar al siguiente.',
        ],
        activity: 'Ora el Salmo 23 versículo por versículo, deteniéndote tras cada uno.',
        group: ['¿Qué salmo te acompañó en un momento difícil?'],
      },
      {
        title: 'Escuchar: lectio divina',
        type: 'audio',
        minutes: 14,
        body: [
          'Es una forma antigua de leer despacio: leer, meditar, orar, descansar. Se lee el mismo pasaje corto tres veces. En la primera, escuchas; en la segunda, notas qué palabra te detiene; en la tercera, respondes.',
        ],
        activity: 'Haz el ejercicio con Juan 1:1–5. Anota la palabra que te detuvo.',
        group: ['¿Qué palabra te detuvo y por qué?'],
      },
      {
        title: 'Un cuaderno de oración',
        type: 'actividad',
        minutes: 10,
        body: [
          'Escribir ayuda a no divagar y deja un registro de cómo Dios responde. Divide una página en tres columnas: gratitud, peticiones, respuestas. Vuelve a ella cada mes.',
        ],
        activity: 'Prepara tu cuaderno y escribe cinco gratitudes y tres peticiones.',
        group: ['¿Qué respuesta a una oración viste que no esperabas?'],
      },
    ],
  },
  {
    id: 'grupo-pequeno',
    title: 'Guiar un grupo pequeño',
    category: 'ministerial',
    tone: 'tile',
    teacher: 'Equipo de liderazgo',
    blurb: 'Para quienes van a conducir una mesa de cinco a diez personas: preguntar bien, escuchar y cuidar.',
    lessons: [
      {
        title: 'Un grupo es una mesa',
        type: 'video',
        minutes: 11,
        body: [
          'Un grupo pequeño no es una clase en miniatura. Es una mesa donde todos hablan, escuchan y se conocen. Con más de diez personas se vuelve reunión; con menos de cinco depende demasiado de quién falte.',
        ],
        activity: 'Dibuja tu grupo ideal: cuántos son, dónde se sientan y quién habla primero.',
        group: ['¿Qué grupo pequeño te marcó y qué lo hacía bueno?'],
      },
      {
        title: 'Hacer buenas preguntas',
        type: 'lectura',
        minutes: 9,
        body: [
          'Una pregunta cerrada tiene una respuesta correcta; una abierta invita a pensar. «¿Qué sentimientos tiene el padre en la parábola?» abre más que «¿Quién es el padre?».',
          'Prepara tres tipos: para observar el texto, para entenderlo y para vivirlo. Las preguntas del plan de lectura sirven de punto de partida.',
        ],
        activity: 'Convierte tres preguntas cerradas en abiertas.',
        group: ['Elige una parábola y escriban entre todos tres preguntas abiertas.'],
      },
      {
        title: 'Cuando alguien habla de más o de menos',
        type: 'audio',
        minutes: 13,
        body: [
          'Para quien monopoliza, ayuda decir «gracias, ¿qué piensan los demás?». Para quien calla, se puede preguntar en privado antes y darle un turno corto. Casi nunca hace falta confrontar frente a todos.',
        ],
        activity: 'Escribe dos frases para cada situación que puedas usar sin incomodar.',
        group: ['¿Qué tipo de participante eres tú en un grupo?'],
      },
      {
        title: 'Cuidar y multiplicar',
        type: 'actividad',
        minutes: 12,
        body: [
          'Un grupo sano cuida a las personas fuera de la reunión: un mensaje, una visita, una comida. Y piensa en el futuro: formar a alguien que pueda guiar otra mesa.',
        ],
        activity: 'Anota el nombre de una persona del grupo a la que escribirás esta semana y de otra que podría liderar.',
        group: ['¿Quién te cuidó cuando lo necesitaste?'],
      },
    ],
  },
  {
    id: 'servir',
    title: 'Servir en equipo',
    category: 'ministerial',
    tone: 'moss',
    teacher: 'Equipo de liderazgo',
    blurb: 'Tres lecciones breves sobre cómo servir con constancia, sin agotarte ni competir.',
    lessons: [
      {
        title: 'Servir es una forma de adorar',
        type: 'video',
        minutes: 9,
        body: [
          'Jesús lavó los pies de sus discípulos y dijo que hicieran lo mismo. Servir no es un puesto: es una actitud que se nota en lo pequeño, como acomodar sillas o recibir a quien llega solo.',
        ],
        activity: 'Haz una lista de cinco servicios invisibles que sostienen una reunión.',
        group: ['¿Quién te sirvió sin que lo notaras?'],
      },
      {
        title: 'Un equipo, muchos dones',
        type: 'lectura',
        minutes: 8,
        body: [
          'Pablo compara a la iglesia con un cuerpo: ninguna parte puede decir a otra que no la necesita. Descubrir lo que haces bien y lo que disfrutas ayuda a servir mejor y a no compararte.',
        ],
        activity: 'Escribe tres cosas que haces con facilidad y que otros agradecen.',
        group: ['¿Qué don ves en la persona a tu izquierda?'],
      },
      {
        title: 'Constancia y descanso',
        type: 'actividad',
        minutes: 10,
        body: [
          'Quien sirve sin descansar termina servicial por obligación. Pon fecha de inicio y de fin a cada compromiso y acuerda con tu líder cuándo vas a parar.',
        ],
        activity: 'Revisa tus compromisos y decide cuál dejarías de hacer este mes.',
        group: ['¿Cómo sabes que necesitas descansar?'],
      },
    ],
  },
  {
    id: 'identidad',
    title: 'Quién soy según Dios',
    category: 'personal',
    tone: 'amber',
    teacher: 'Equipo pastoral',
    blurb: 'Cuatro lecciones para distinguir entre lo que otros dicen de mí y lo que Dios ha dicho.',
    lessons: [
      {
        title: 'Creado y amado',
        type: 'video',
        minutes: 12,
        body: [
          'Antes de hacer algo, ya éramos «a imagen de Dios». Nuestro valor no se gana con logros ni se pierde con fracasos: viene de haber sido creados y amados.',
        ],
        activity: 'Lee Génesis 1:26–31 y subraya cada vez que Dios mira lo que hizo.',
        group: ['¿Qué etiqueta te pusieron de chico que todavía te pesa?'],
      },
      {
        title: 'Quién soy en Cristo',
        type: 'lectura',
        minutes: 9,
        body: [
          'Efesios 1 usa palabras como escogidos, adoptados, perdonados, sellados. No son metas, son descripciones de lo que Dios ya hizo con quien confía en Cristo.',
        ],
        activity: 'Haz una lista de las palabras de Efesios 1:3–14 que describen quién eres.',
        group: ['¿Cuál de esas palabras te cuesta creer?'],
      },
      {
        title: 'Las voces que me definen',
        type: 'audio',
        minutes: 14,
        body: [
          'Todos escuchamos voces: la de la familia, el trabajo, las redes, nuestra propia crítica. Ponerles nombre quita poder. Luego se pregunta: ¿esto coincide con lo que Dios dice?',
        ],
        activity: 'Anota tres frases que te repites. Al lado de cada una escribe qué dice Dios al respecto.',
        group: ['¿Qué voz es hoy la más fuerte?'],
      },
      {
        title: 'Vivir como hijo',
        type: 'actividad',
        minutes: 10,
        body: [
          'Un hijo no vive para ganarse un lugar en casa. Puede descansar, equivocarse y volver. Esta semana, practica una acción desde esa seguridad.',
        ],
        activity: 'Escoge una decisión de esta semana y tómala desde la seguridad de ser hijo, no desde el miedo a fallar.',
        group: ['¿Qué haría distinto si no tuviera que demostrar nada?'],
      },
    ],
  },
  {
    id: 'tiempo-dinero',
    title: 'Tiempo, dinero y descanso',
    category: 'personal',
    tone: 'tile',
    teacher: 'Equipo pastoral',
    blurb: 'Tres recursos limitados y cómo administrarlos como un regalo, sin culpa ni apuro.',
    lessons: [
      {
        title: 'El tiempo como regalo',
        type: 'video',
        minutes: 11,
        body: [
          'Todos tenemos las mismas veinticuatro horas. La pregunta no es cuánto tiempo tengo sino qué es lo primero que le doy. Si lo importante queda para lo que sobre, nunca llega.',
        ],
        activity: 'Anota cómo usaste las últimas 48 horas y marca lo que repetirías.',
        group: ['¿Qué te roba tiempo sin que lo notes?'],
      },
      {
        title: 'Generosidad',
        type: 'lectura',
        minutes: 8,
        body: [
          'La Biblia presenta la generosidad como una forma de confiar. Dar de lo que tenemos nos recuerda que no es nuestro. Empieza con una cantidad definida y constante, no con lo que sobre.',
        ],
        activity: 'Decide una cantidad o gesto de generosidad para este mes y anótalo.',
        group: ['¿Quién fue generoso contigo?'],
      },
      {
        title: 'Descanso',
        type: 'audio',
        minutes: 12,
        body: [
          'Dios descansó el séptimo día y lo apartó. El descanso no es un premio al trabajo: es una declaración de que el mundo sigue en pie sin nosotros.',
        ],
        activity: 'Aparta un bloque de dos horas sin pantallas esta semana.',
        group: ['¿Qué te cuesta soltar para descansar?'],
      },
      {
        title: 'Un plan sencillo',
        type: 'actividad',
        minutes: 10,
        body: [
          'Elige un solo cambio en cada área: una hora de la semana para Dios, un hábito de ahorro o de dar, un día de descanso. Sostenlo cuatro semanas antes de sumar otro.',
        ],
        activity: 'Escribe tus tres cambios y compártelos con una persona que te pregunte cómo vas.',
        group: ['¿Quién te ayudará a sostener el cambio?'],
      },
    ],
  },
]

export const courseById = (id) => COURSES.find((c) => c.id === id)
export const lessonCount = (c) => c.lessons.length
