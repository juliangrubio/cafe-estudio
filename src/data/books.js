// Los 66 libros, en el mismo orden que public/data/biblia.json.
// `clave` es [capítulo, versículo]: el texto se toma de la Biblia cargada, no se copia aquí.

export const GENRES = {
  historia: {
    label: 'Historia',
    tip: 'Los relatos muestran lo que Dios hace. No todo lo que hacen los personajes es un modelo a imitar.',
  },
  ley: {
    label: 'Ley',
    tip: 'La ley revela el carácter de Dios y cómo vive su pueblo. Busca el principio que hay detrás de cada mandato.',
  },
  poesia: {
    label: 'Poesía',
    tip: 'Lee despacio. La poesía usa imágenes y emociones; pregúntate qué verdad quiere despertar.',
  },
  sabiduria: {
    label: 'Sabiduría',
    tip: 'Los proverbios son principios generales, no promesas automáticas. Lee cada uno dentro de su contraste.',
  },
  profeta: {
    label: 'Profecía',
    tip: 'Los profetas llaman al pueblo a volver al pacto: advertencia, juicio y esperanza van juntos.',
  },
  evangelio: {
    label: 'Evangelio',
    tip: 'Los Evangelios cuentan la vida de Jesús con un propósito: que lo conozcamos y creamos en él.',
  },
  carta: {
    label: 'Carta',
    tip: 'Las cartas se escribieron a personas reales con problemas concretos. Entiende la situación antes de aplicar.',
  },
  apocalipsis: {
    label: 'Apocalipsis',
    tip: 'Lenguaje simbólico escrito para consolar a la iglesia. Busca el mensaje central más que cada detalle.',
  },
}

// [abbrev, nombre, testamento, género, autor, fecha, tema, [cap, vers] clave]
const ROWS = [
  ['gn', 'Génesis', 'AT', 'historia', 'Moisés (tradicionalmente)', 'c. 1445–1405 a.C.',
    'El origen del mundo, de la humanidad y del pueblo de Dios. Desde la creación hasta José en Egipto: Dios elige a Abraham para bendecir a todas las familias de la tierra.', [12, 3]],
  ['ex', 'Éxodo', 'AT', 'ley', 'Moisés', 'c. 1445–1405 a.C.',
    'Dios libera a Israel de la esclavitud en Egipto, hace un pacto con él en el Sinaí y habita en medio de su pueblo en el tabernáculo.', [20, 2]],
  ['lv', 'Levítico', 'AT', 'ley', 'Moisés', 'c. 1445–1405 a.C.',
    'Cómo puede vivir cerca de un Dios santo un pueblo que falla: sacrificios, sacerdocio, fiestas y leyes de pureza.', [19, 2]],
  ['nm', 'Números', 'AT', 'ley', 'Moisés', 'c. 1445–1405 a.C.',
    'Cuarenta años en el desierto: censos, quejas y desobediencia, y la fidelidad de Dios con una generación que no confía.', [6, 24]],
  ['dt', 'Deuteronomio', 'AT', 'ley', 'Moisés', 'c. 1406 a.C.',
    'Los discursos de despedida de Moisés en las llanuras de Moab: recordar lo que Dios hizo y renovar el pacto antes de entrar a la tierra.', [6, 5]],
  ['js', 'Josué', 'AT', 'historia', 'Tradicionalmente Josué', 'c. 1400–1370 a.C.',
    'Israel entra a Canaán y recibe la tierra prometida. Dios cumple su palabra con el pueblo que le obedece.', [1, 9]],
  ['jud', 'Jueces', 'AT', 'historia', 'Tradicionalmente Samuel', 'c. 1050–1000 a.C.',
    'Un ciclo que se repite: el pueblo olvida a Dios, sufre opresión, clama y Dios envía un libertador. Cada uno hacía lo que le parecía bien.', [21, 25]],
  ['rt', 'Rut', 'AT', 'historia', 'Anónimo', 'Tiempos de los jueces',
    'Una extranjera fiel y un pariente redentor. Dios cuida de los desamparados y prepara el linaje de David.', [1, 16]],
  ['1sm', '1 Samuel', 'AT', 'historia', 'Anónimo', 'c. 1100–1010 a.C.',
    'El paso de los jueces a los reyes: Samuel, el fracaso de Saúl y la elección de David, un hombre conforme al corazón de Dios.', [16, 7]],
  ['2sm', '2 Samuel', 'AT', 'historia', 'Anónimo', 'c. 1010–970 a.C.',
    'David como rey: sus victorias, el pacto de Dios con su casa, su pecado con Betsabé y las consecuencias.', [7, 16]],
  ['1kgs', '1 Reyes', 'AT', 'historia', 'Anónimo', 'c. 970–853 a.C.',
    'Salomón construye el templo, el reino se divide y los profetas, con Elías, llaman al pueblo a volver a Jehová.', [18, 21]],
  ['2kgs', '2 Reyes', 'AT', 'historia', 'Anónimo', 'c. 853–586 a.C.',
    'La caída de Israel (722 a.C.) y de Judá (586 a.C.): la historia vista como consecuencia de abandonar el pacto.', [23, 25]],
  ['1ch', '1 Crónicas', 'AT', 'historia', 'Anónimo (tradicionalmente Esdras)', 'c. 450–400 a.C.',
    'La historia de Israel contada para los que volvieron del exilio: la línea de David y el lugar central del templo.', [29, 11]],
  ['2ch', '2 Crónicas', 'AT', 'historia', 'Anónimo (tradicionalmente Esdras)', 'c. 450–400 a.C.',
    'De Salomón al decreto de Ciro: reyes que buscan a Dios y reyes que se apartan, con esperanza de restauración.', [7, 14]],
  ['ezr', 'Esdras', 'AT', 'historia', 'Esdras', 'c. 450–430 a.C.',
    'El regreso del exilio: la reconstrucción del templo y la reforma de Esdras, maestro de la ley.', [7, 10]],
  ['ne', 'Nehemías', 'AT', 'historia', 'Nehemías', 'c. 430 a.C.',
    'Nehemías reconstruye las murallas de Jerusalén y el pueblo renueva su compromiso con la ley de Dios.', [8, 10]],
  ['et', 'Ester', 'AT', 'historia', 'Anónimo', 'c. 470–465 a.C.',
    'Sin nombrarse, Dios preserva a su pueblo en el imperio persa por medio de una joven valiente.', [4, 14]],
  ['job', 'Job', 'AT', 'sabiduria', 'Anónimo', 'Fecha incierta',
    'El sufrimiento del justo y los límites de la sabiduría humana. Dios responde con su presencia, no con explicaciones.', [19, 25]],
  ['ps', 'Salmos', 'AT', 'poesia', 'David y otros (Asaf, hijos de Coré, Salomón, Moisés)', 'c. 1400–400 a.C.',
    'Ciento cincuenta cantos y oraciones para toda la vida: alabanza, lamento, confianza y arrepentimiento.', [23, 1]],
  ['prv', 'Proverbios', 'AT', 'sabiduria', 'Salomón y otros sabios', 'c. 950–700 a.C.',
    'El temor de Jehová es el principio de la sabiduría. Consejos prácticos sobre el trabajo, las palabras, el dinero y las relaciones.', [3, 5]],
  ['ec', 'Eclesiastés', 'AT', 'sabiduria', 'El Predicador (tradicionalmente Salomón)', 'c. 935 a.C.',
    'La vida «debajo del sol» sin Dios es vacía. Disfrutar sus dones y temerle es lo que da sentido.', [12, 13]],
  ['so', 'Cantares', 'AT', 'sabiduria', 'Salomón', 'c. 965 a.C.',
    'Un poema sobre el amor entre un hombre y una mujer, regalo de Dios que también apunta a un amor mayor.', [8, 6]],
  ['is', 'Isaías', 'AT', 'profeta', 'Isaías', 'c. 740–680 a.C.',
    'Juicio y consuelo. Dios es santo y, aun así, promete un Siervo que cargará con el pecado de su pueblo.', [9, 6]],
  ['jr', 'Jeremías', 'AT', 'profeta', 'Jeremías', 'c. 627–580 a.C.',
    'El profeta que llora anuncia el exilio por la infidelidad de Judá y promete un nuevo pacto escrito en el corazón.', [29, 11]],
  ['lm', 'Lamentaciones', 'AT', 'poesia', 'Jeremías (tradicionalmente)', 'c. 586 a.C.',
    'Cinco poemas de duelo por Jerusalén destruida. Aun en el dolor, la misericordia de Dios es nueva cada mañana.', [3, 22]],
  ['ez', 'Ezequiel', 'AT', 'profeta', 'Ezequiel', 'c. 593–571 a.C.',
    'Desde el exilio, Ezequiel ve la gloria de Dios dejar el templo y promete corazón nuevo y vida a los huesos secos.', [36, 26]],
  ['dn', 'Daniel', 'AT', 'profeta', 'Daniel', 'c. 535–530 a.C.',
    'Fidelidad en Babilonia y visiones de un reino de Dios que sobrevive a todos los imperios.', [3, 17]],
  ['ho', 'Oseas', 'AT', 'profeta', 'Oseas', 'c. 755–710 a.C.',
    'El amor persistente de Dios por un pueblo infiel, ilustrado en el matrimonio del profeta.', [6, 6]],
  ['jl', 'Joel', 'AT', 'profeta', 'Joel', 'Fecha debatida',
    'Una plaga de langostas anuncia el día de Jehová. Dios llama al arrepentimiento y promete derramar su Espíritu.', [2, 28]],
  ['am', 'Amós', 'AT', 'profeta', 'Amós', 'c. 760 a.C.',
    'Un pastor de Judá denuncia la injusticia social y la religión vacía en Israel.', [5, 24]],
  ['ob', 'Abdías', 'AT', 'profeta', 'Abdías', 'c. 586 a.C. (debatido)',
    'Juicio contra Edom por su orgullo y su violencia contra su hermano Judá.', [1, 15]],
  ['jn', 'Jonás', 'AT', 'profeta', 'Jonás', 'c. 780–750 a.C.',
    'Un profeta reacio descubre que la compasión de Dios alcanza hasta Nínive.', [2, 9]],
  ['mi', 'Miqueas', 'AT', 'profeta', 'Miqueas', 'c. 735–700 a.C.',
    'Juicio por la injusticia, el anuncio del gobernante que nacerá en Belén y lo que Dios pide: hacer justicia y amar misericordia.', [6, 8]],
  ['na', 'Nahúm', 'AT', 'profeta', 'Nahúm', 'c. 663–612 a.C.',
    'La caída de Nínive. Jehová es bueno, fortaleza en el día de la angustia.', [1, 7]],
  ['hk', 'Habacuc', 'AT', 'profeta', 'Habacuc', 'c. 610–600 a.C.',
    'Un diálogo honesto con Dios sobre la injusticia. El justo por su fe vivirá.', [2, 4]],
  ['zp', 'Sofonías', 'AT', 'profeta', 'Sofonías', 'c. 630 a.C.',
    'El día de Jehová como juicio y como purificación. Dios se goza con su pueblo con cánticos.', [3, 17]],
  ['hg', 'Hageo', 'AT', 'profeta', 'Hageo', '520 a.C.',
    'Después del exilio, Hageo urge al pueblo a reconstruir el templo y a poner a Dios primero.', [1, 5]],
  ['zc', 'Zacarías', 'AT', 'profeta', 'Zacarías', 'c. 520–480 a.C.',
    'Visiones de ánimo para los que reconstruyen: no con ejército ni con fuerza, sino con el Espíritu de Dios. Viene un rey humilde.', [4, 6]],
  ['ml', 'Malaquías', 'AT', 'profeta', 'Malaquías', 'c. 430 a.C.',
    'El último libro del Antiguo Testamento: Dios reclama un pueblo fiel y anuncia al mensajero que prepara el camino.', [3, 10]],
  ['mt', 'Mateo', 'NT', 'evangelio', 'Mateo, apóstol', 'c. 55–65 d.C.',
    'Jesús es el Rey y Mesías prometido. Enseña el reino de los cielos y envía a sus discípulos a todas las naciones.', [28, 19]],
  ['mk', 'Marcos', 'NT', 'evangelio', 'Juan Marcos', 'c. 55–65 d.C.',
    'El Evangelio más breve y veloz: Jesús, el Siervo e Hijo de Dios, da su vida en rescate por muchos.', [10, 45]],
  ['lk', 'Lucas', 'NT', 'evangelio', 'Lucas, médico y compañero de Pablo', 'c. 60 d.C.',
    'Jesús busca y salva lo que se había perdido. Atención especial a los pobres, las mujeres y los marginados.', [19, 10]],
  ['jo', 'Juan', 'NT', 'evangelio', 'Juan, apóstol', 'c. 85–95 d.C.',
    'Jesús es el Verbo hecho carne. Siete señales y siete «Yo soy» para que creamos y tengamos vida en su nombre.', [3, 16]],
  ['act', 'Hechos', 'NT', 'historia', 'Lucas', 'c. 62 d.C.',
    'Del Espíritu en Pentecostés a Pablo en Roma: la iglesia crece desde Jerusalén hasta los confines de la tierra.', [1, 8]],
  ['rm', 'Romanos', 'NT', 'carta', 'Pablo', 'c. 57 d.C.',
    'El evangelio explicado: todos pecaron, la justicia de Dios llega por la fe en Cristo y transforma la vida entera.', [5, 8]],
  ['1co', '1 Corintios', 'NT', 'carta', 'Pablo', 'c. 55 d.C.',
    'Pablo corrige a una iglesia dividida y confundida: unidad, santidad, dones espirituales y amor.', [13, 13]],
  ['2co', '2 Corintios', 'NT', 'carta', 'Pablo', 'c. 56 d.C.',
    'Fuerza en la debilidad. Pablo defiende su ministerio y habla del consuelo y de la reconciliación.', [5, 17]],
  ['gl', 'Gálatas', 'NT', 'carta', 'Pablo', 'c. 48–55 d.C.',
    'Somos justificados por la fe y no por las obras de la ley. Cristo nos hizo libres.', [2, 20]],
  ['eph', 'Efesios', 'NT', 'carta', 'Pablo', 'c. 60–62 d.C.',
    'La iglesia como cuerpo de Cristo: lo que Dios hizo (capítulos 1 a 3) y cómo vivir en consecuencia (4 a 6).', [2, 8]],
  ['ph', 'Filipenses', 'NT', 'carta', 'Pablo', 'c. 60–62 d.C.',
    'Una carta de gozo escrita desde la cárcel. La humildad y la mente de Cristo.', [4, 13]],
  ['cl', 'Colosenses', 'NT', 'carta', 'Pablo', 'c. 60–62 d.C.',
    'La supremacía de Cristo sobre toda filosofía y poder. Vivir como quienes ya resucitaron con él.', [3, 23]],
  ['1ts', '1 Tesalonicenses', 'NT', 'carta', 'Pablo', 'c. 50–51 d.C.',
    'Ánimo para una iglesia joven y perseguida, con la esperanza del regreso de Cristo.', [5, 16]],
  ['2ts', '2 Tesalonicenses', 'NT', 'carta', 'Pablo', 'c. 51–52 d.C.',
    'Aclaraciones sobre el día del Señor y el llamado a trabajar con tranquilidad.', [3, 3]],
  ['1tm', '1 Timoteo', 'NT', 'carta', 'Pablo', 'c. 62–64 d.C.',
    'Instrucciones de Pablo a Timoteo para ordenar y cuidar la iglesia en Éfeso.', [4, 12]],
  ['2tm', '2 Timoteo', 'NT', 'carta', 'Pablo', 'c. 66–67 d.C.',
    'Las últimas palabras de Pablo: sé fiel, guarda el evangelio y persevera.', [3, 16]],
  ['tt', 'Tito', 'NT', 'carta', 'Pablo', 'c. 62–64 d.C.',
    'Orden en las iglesias de Creta y buenas obras como fruto de la gracia.', [2, 11]],
  ['phm', 'Filemón', 'NT', 'carta', 'Pablo', 'c. 60–62 d.C.',
    'Una carta breve y personal: Onésimo vuelve como hermano, no como esclavo.', [1, 16]],
  ['hb', 'Hebreos', 'NT', 'carta', 'Anónimo', 'c. 60–69 d.C.',
    'Jesús es superior a los ángeles, a Moisés y a los sacerdotes. Un llamado a perseverar en la fe.', [11, 1]],
  ['jm', 'Santiago', 'NT', 'carta', 'Santiago, hermano de Jesús', 'c. 45–50 d.C.',
    'Una fe viva se ve en las obras. Sabiduría práctica para la prueba, las palabras y la justicia.', [1, 22]],
  ['1pe', '1 Pedro', 'NT', 'carta', 'Pedro, apóstol', 'c. 62–64 d.C.',
    'Esperanza y firmeza para cristianos que sufren como extranjeros en su propia tierra.', [5, 7]],
  ['2pe', '2 Pedro', 'NT', 'carta', 'Pedro, apóstol', 'c. 65–68 d.C.',
    'Crecer en el conocimiento de Cristo y no dejarse engañar por falsos maestros.', [3, 9]],
  ['1jo', '1 Juan', 'NT', 'carta', 'Juan, apóstol', 'c. 85–95 d.C.',
    'Certeza de vida eterna: andar en luz, obedecer y amarnos unos a otros.', [4, 8]],
  ['2jo', '2 Juan', 'NT', 'carta', 'Juan, apóstol', 'c. 85–95 d.C.',
    'Andar en la verdad y en amor, y cuidarse de los que engañan.', [1, 6]],
  ['3jo', '3 Juan', 'NT', 'carta', 'Juan, apóstol', 'c. 85–95 d.C.',
    'Hospitalidad hacia los que sirven en la verdad y una advertencia contra Diótrefes.', [1, 4]],
  ['jd', 'Judas', 'NT', 'carta', 'Judas, hermano de Santiago', 'c. 65–80 d.C.',
    'Contender por la fe que fue dada una vez a los santos.', [1, 24]],
  ['re', 'Apocalipsis', 'NT', 'apocalipsis', 'Juan, apóstol', 'c. 95 d.C.',
    'La visión de Jesucristo victorioso: consuelo para la iglesia perseguida y la promesa de cielos nuevos y tierra nueva.', [21, 4]],
]

export const BOOKS = ROWS.map(([id, name, testament, genre, author, date, theme, key], index) => ({
  id, name, testament, genre, author, date, theme, key, index,
}))

const byId = new Map(BOOKS.map((b) => [b.id, b]))
export const bookById = (id) => byId.get(id)

export const OT = BOOKS.filter((b) => b.testament === 'AT')
export const NT = BOOKS.filter((b) => b.testament === 'NT')

/** "Génesis 1–3", "Génesis 50 · Éxodo 1–2". Recibe [{ book, chapter }] ordenado. */
export function refLabel(chapters) {
  const groups = []
  for (const { book, chapter } of chapters) {
    const last = groups[groups.length - 1]
    if (last && last.book === book) last.to = chapter
    else groups.push({ book, from: chapter, to: chapter })
  }
  return groups
    .map((g) => `${bookById(g.book).name} ${g.from === g.to ? g.from : `${g.from}–${g.to}`}`)
    .join(' · ')
}
