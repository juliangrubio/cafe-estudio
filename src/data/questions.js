// Preguntas guiadas del método Observar → Interpretar → Aplicar.
// Cada género tiene tres variantes por paso; el día elige una de forma estable.

export const STEPS = [
  { id: 'observa', label: 'Observa', hint: '¿Qué dice el texto?' },
  { id: 'interpreta', label: 'Interpreta', hint: '¿Qué significa?' },
  { id: 'aplica', label: 'Aplica', hint: '¿Qué haré con esto?' },
]

const BANK = {
  historia: [
    ['¿Quiénes son los personajes y qué hace cada uno?', '¿Qué hace Dios en estos capítulos? Anota tres acciones suyas.', '¿Qué decisión importante se toma y qué pasa después?'],
    ['¿Qué muestra este relato sobre el carácter de Dios?', '¿Qué errores o aciertos ves en las personas, y qué enseñan?', '¿Cómo encaja esta historia en el plan de Dios para su pueblo?'],
    ['¿Con qué personaje te identificas hoy, y por qué?', '¿Qué cosa concreta cambiarás hoy a partir de lo que leíste?', '¿Qué le dirías a Dios después de esta lectura?'],
  ],
  ley: [
    ['¿Qué mandatos o instrucciones aparecen? Haz una lista corta.', '¿Qué razón da Dios para lo que pide?', '¿A quién va dirigido y en qué situación?'],
    ['¿Qué dice este mandato sobre cómo es Dios?', '¿Qué principio hay detrás, más allá de la costumbre de la época?', '¿Cómo se ilumina o se cumple esto en Jesús?'],
    ['¿Qué principio de estos capítulos aplica a tu vida hoy?', '¿Qué área de tu vida le entregarías a Dios a partir de esto?', '¿Cómo cuidarías mejor a alguien cercano con esto en mente?'],
  ],
  poesia: [
    ['¿Qué imágenes o comparaciones se usan?', '¿Qué emociones aparecen y cómo cambian a lo largo del texto?', '¿Qué palabras se repiten?'],
    ['¿Qué verdad sobre Dios sostiene al que ora aquí?', '¿Qué le pide o le agradece el autor a Dios?', '¿Qué quiere despertar este poema en quien lo lee?'],
    ['Reescribe un verso como oración propia.', '¿Qué situación tuya necesita esta oración hoy?', '¿A quién podrías compartirle este texto como ánimo?'],
  ],
  sabiduria: [
    ['¿Qué contraste o comparación hace el texto?', '¿Qué consejo práctico aparece?', '¿Qué pregunta de fondo está tratando el autor?'],
    ['¿Es una regla general o una promesa? ¿Por qué?', '¿Qué dice esto sobre vivir con temor de Jehová?', '¿Qué sabiduría te falta para ver esto con claridad?'],
    ['¿Dónde necesitas sabiduría esta semana?', '¿Qué hábito pequeño pondrías en práctica?', '¿Qué conversación pendiente se beneficiaría de este consejo?'],
  ],
  profeta: [
    ['¿De qué acusa o advierte Dios a su pueblo?', '¿Qué promesa o esperanza aparece?', '¿Qué imágenes o acciones simbólicas usa el profeta?'],
    ['¿Qué muestra esto sobre la justicia y la misericordia de Dios?', '¿Cómo se ilumina o se cumple en Cristo?', '¿Qué tenía que cambiar el pueblo, y por qué le costaba?'],
    ['¿Qué hay en tu vida parecido a lo que Dios reprende o promete aquí?', '¿Qué paso de regreso o de confianza puedes dar hoy?', '¿Qué injusticia cercana te toca responder?'],
  ],
  evangelio: [
    ['¿Qué dice y qué hace Jesús en este pasaje?', '¿Cómo reaccionan las personas a su alrededor?', '¿Qué palabra o frase de Jesús te llama la atención?'],
    ['¿Qué revela este pasaje sobre quién es Jesús?', '¿Qué esperaba la gente y qué hizo Jesús en realidad?', '¿Qué conexión hay con el Antiguo Testamento?'],
    ['Si Jesús te dijera hoy esas mismas palabras, ¿cómo responderías?', '¿Qué paso de seguimiento concreto te pide este texto?', '¿A quién le podrías mostrar lo que Jesús hace aquí?'],
  ],
  carta: [
    ['¿A quién escribe, y qué situación atraviesan?', '¿Qué se repite: palabras, ideas, mandatos?', '¿Qué conectores («por tanto», «porque») muestran el hilo del argumento?'],
    ['¿Cuál es la idea central de este pasaje?', '¿Qué verdad sobre Cristo sostiene el mandato?', '¿Qué significaba esto para los primeros lectores?'],
    ['¿Qué mandato o ánimo recibes hoy?', '¿Qué relación o hábito debería cambiar por esto?', 'Escribe una oración de una sola frase a partir de este pasaje.'],
  ],
  apocalipsis: [
    ['¿Qué símbolos o números aparecen?', '¿Qué dice Dios o Jesús a la iglesia?', '¿Qué escena se repite o cambia?'],
    ['¿Qué consuelo recibía con esto la iglesia perseguida?', '¿Qué dice sobre quién reina de verdad?', '¿Qué imagen del Antiguo Testamento hay detrás de este símbolo?'],
    ['¿Qué esperanza te sostiene hoy?', '¿Dónde necesitas perseverar?', 'Sabiendo cómo termina la historia, ¿qué te cuesta soltar?'],
  ],
}

/** Tres preguntas (una por paso) para el día `day` según el género. */
export function questionsFor(genre, day) {
  const bank = BANK[genre] || BANK.historia
  return STEPS.map((step, i) => ({ ...step, text: bank[i][(day + i) % 3] }))
}

// Apuntes de contexto por capítulo. Si un día incluye alguno de estos capítulos,
// se muestran junto a la lectura. Es el lugar para que los líderes sumen notas:
// la clave es «libro.capítulo» (ver ids en books.js).
export const CHAPTER_NOTES = {
  'gn.1': {
    text: 'Génesis 1 no compite con la ciencia: responde quién creó y para qué. En el mundo antiguo cada dios gobernaba un rincón (el sol, el mar, la tormenta). Aquí un solo Dios crea todo con su palabra y lo declara bueno. Fíjate en el patrón que se repite: dijo Dios, fue así, vio Dios que era bueno.',
    ask: '¿Qué te dice que Dios haya llamado «bueno» a lo creado antes de que existiera el ser humano?',
  },
  'gn.3': {
    text: 'La primera ruptura empieza con una pregunta sobre lo que Dios dijo. Al final, es Dios quien sale a buscar al hombre, y en 3:15 anuncia una promesa que los cristianos leen como la primera señal del Salvador.',
  },
  'gn.12': {
    text: 'Dios llama a Abram con una promesa triple: tierra, descendencia y bendición para todas las familias de la tierra. Israel nace para bendecir al mundo, no solo para ser bendecido.',
    ask: '¿A quién podría bendecir Dios a través de lo que él te ha dado?',
  },
  'ex.12': {
    text: 'La Pascua es la noche en que Dios libera a su pueblo: un cordero sin defecto, su sangre en los postes y la familia a salvo. Juan presenta a Jesús como el Cordero de Dios (Juan 1:29).',
  },
  'ex.20': {
    text: 'Los diez mandamientos empiezan recordando el rescate, no la obligación. Primero Dios libera, después da la ley. La obediencia es la respuesta de un pueblo ya rescatado.',
  },
  'ps.23': {
    text: 'Salmo de David, que fue pastor. Hay dos imágenes: Jehová como pastor (versículos 1 a 4) y como anfitrión de una mesa (5 y 6). Mira el cambio en el versículo 4: pasa de hablar de Dios («él me guiará») a hablar con Dios («tú estarás conmigo»).',
    ask: '¿En qué momento de tu vida pasaste de saber cosas de Dios a hablar con él?',
  },
  'ps.119': {
    text: 'El salmo más largo (176 versículos) es un acróstico: cada grupo de ocho versículos empieza con una letra del alfabeto hebreo, de la primera a la última. Casi cada versículo nombra la Palabra de Dios con un sinónimo: ley, testimonios, mandamientos, dichos, juicios.',
    ask: 'Elige un versículo y subraya qué hace el autor con la Palabra: ¿la ama, la guarda, la medita?',
  },
  'is.53': {
    text: 'Es el cuarto cántico del Siervo de Jehová. Escrito unos 700 años antes de Jesús, describe a un siervo que sufre en lugar de otros. El Nuevo Testamento lo aplica a Jesús (Hechos 8:32–35 y 1 Pedro 2:24).',
  },
  'lk.15': {
    text: 'Tres parábolas de lo perdido: la oveja, la moneda y los dos hijos. Jesús las cuenta ante fariseos que criticaban que comiera con pecadores. Fíjate en el hijo mayor: la parábola termina sin decirnos qué decidió.',
    ask: '¿Con cuál de los dos hijos te cuesta más identificarte?',
  },
  'mt.5': {
    text: 'El Sermón del monte empieza con las bienaventuranzas. Jesús describe cómo es la gente del reino antes de pedirle nada. «Bienaventurado» se puede leer como «dichoso a los ojos de Dios».',
  },
  'jo.1': {
    text: 'El prólogo (1:1–18) abre con las mismas palabras de Génesis 1:1: «en el principio». Juan presenta a Jesús como el Verbo, la Palabra, que estaba con Dios, era Dios y se hizo carne. El resto del Evangelio desarrolla esa afirmación.',
    ask: 'Compara Juan 1:1–5 con Génesis 1:1–5. ¿Qué palabras comparten?',
  },
  'jo.3': {
    text: 'Una conversación de noche con Nicodemo, maestro de Israel. Nacer de nuevo es obra de Dios, no esfuerzo humano. Juan 3:16 forma parte de la explicación de Jesús; léelo dentro de la conversación completa.',
  },
  'act.2': {
    text: 'Pentecostés: el Espíritu llega cincuenta días después de la Pascua. Pedro explica lo que pasa con Joel 2 y los Salmos. Compara las lenguas de este capítulo con la dispersión de Babel en Génesis 11.',
  },
  'rm.8': {
    text: 'La cima de Romanos. Ninguna condenación (8:1), vida por el Espíritu, adopción como hijos y la certeza de que nada puede separarnos del amor de Dios (8:38–39). Llega después de la lucha del capítulo 7.',
    ask: '¿Qué te dice 8:1 si lo lees en voz alta pensando en tu último error?',
  },
  '1co.13': {
    text: 'No se escribió para bodas. Pablo se lo dice a una iglesia dividida que presumía de sus dones: el amor es la manera correcta de ejercerlos.',
  },
  're.21': {
    text: 'La Biblia termina como empezó: con un jardín que ahora es ciudad. Dios habita con las personas, enjuga toda lágrima y hace nuevas todas las cosas. Compáralo con Génesis 1 a 3.',
  },
}
