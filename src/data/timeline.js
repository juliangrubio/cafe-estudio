// Línea del tiempo bíblica. Las fechas son aproximadas y siguen la cronología tradicional;
// `year` es negativo para a.C. y se usa solo para ordenar.
// `ref` apunta a un capítulo [libro, capítulo] para abrirlo en el lector.

export const ERAS = [
  { id: 'origenes', label: 'Orígenes', span: 'Antes de c. 2100 a.C.', tone: 'moss' },
  { id: 'patriarcas', label: 'Patriarcas', span: 'c. 2100–1700 a.C.', tone: 'amber' },
  { id: 'exodo', label: 'Éxodo y ley', span: 'c. 1450–1400 a.C.', tone: 'tile' },
  { id: 'jueces', label: 'Jueces y reyes', span: 'c. 1400–930 a.C.', tone: 'moss' },
  { id: 'reinos', label: 'Reinos y profetas', span: '930–586 a.C.', tone: 'amber' },
  { id: 'exilio', label: 'Exilio y regreso', span: '586–430 a.C.', tone: 'tile' },
  { id: 'silencio', label: 'Entre los testamentos', span: '430 a.C.–5 a.C.', tone: 'moss' },
  { id: 'jesus', label: 'Jesús', span: 'c. 5 a.C.–30 d.C.', tone: 'amber' },
  { id: 'iglesia', label: 'La iglesia primitiva', span: 'c. 30–95 d.C.', tone: 'tile' },
]

export const EVENTS = [
  { era: 'origenes', year: -4000, when: 'El principio', title: 'Creación', text: 'Dios crea los cielos y la tierra y declara buena su obra. Hace al ser humano a su imagen.', ref: ['gn', 1] },
  { era: 'origenes', year: -3900, when: 'Poco después', title: 'La caída', text: 'Adán y Eva desobedecen. Se rompe la relación con Dios, pero Dios promete rescate.', ref: ['gn', 3] },
  { era: 'origenes', year: -2500, when: 'Antes de Abraham', title: 'El diluvio', text: 'Dios preserva a Noé y a su familia. Después de las aguas, hace un pacto con toda la creación.', ref: ['gn', 6] },
  { era: 'origenes', year: -2200, when: 'Antes de Abraham', title: 'Babel', text: 'La humanidad intenta hacerse un nombre. Dios dispersa los idiomas y los pueblos.', ref: ['gn', 11] },
  { era: 'patriarcas', year: -2090, when: 'c. 2090 a.C.', title: 'Dios llama a Abraham', text: 'Promete tierra, descendencia y bendición para todas las familias de la tierra.', ref: ['gn', 12] },
  { era: 'patriarcas', year: -1900, when: 'c. 1900 a.C.', title: 'Isaac y Jacob', text: 'La promesa pasa de padre a hijo. Jacob recibe el nombre de Israel.', ref: ['gn', 32] },
  { era: 'patriarcas', year: -1880, when: 'c. 1880 a.C.', title: 'José en Egipto', text: 'Vendido por sus hermanos, José llega a gobernar Egipto y salva a su familia del hambre.', ref: ['gn', 41] },
  { era: 'exodo', year: -1446, when: 'c. 1446 a.C.', title: 'El éxodo', text: 'Dios libera a Israel de la esclavitud por medio de Moisés. Celebran la primera Pascua.', ref: ['ex', 12] },
  { era: 'exodo', year: -1445, when: 'c. 1445 a.C.', title: 'El Sinaí', text: 'Dios da los diez mandamientos y hace pacto con su pueblo. Habita entre ellos en el tabernáculo.', ref: ['ex', 20] },
  { era: 'exodo', year: -1406, when: 'c. 1406 a.C.', title: 'Entrada a Canaán', text: 'Después de cuarenta años en el desierto, Josué guía al pueblo a la tierra prometida.', ref: ['js', 3] },
  { era: 'jueces', year: -1200, when: 'c. 1380–1050 a.C.', title: 'Los jueces', text: 'Un ciclo de olvido, opresión, clamor y libertadores como Débora, Gedeón y Sansón.', ref: ['jud', 6] },
  { era: 'jueces', year: -1050, when: 'c. 1050 a.C.', title: 'Saúl, primer rey', text: 'El pueblo pide un rey como las otras naciones. Samuel unge a Saúl.', ref: ['1sm', 8] },
  { era: 'jueces', year: -1010, when: 'c. 1010 a.C.', title: 'David', text: 'Dios elige a un pastor como rey. Le promete que su reino será eterno.', ref: ['2sm', 7] },
  { era: 'jueces', year: -966, when: 'c. 966 a.C.', title: 'Salomón y el templo', text: 'El hijo de David construye el templo en Jerusalén y pide sabiduría a Dios.', ref: ['1kgs', 8] },
  { era: 'reinos', year: -930, when: '930 a.C.', title: 'El reino se divide', text: 'Israel al norte y Judá al sur. Elías y Eliseo llaman a volver a Jehová.', ref: ['1kgs', 12] },
  { era: 'reinos', year: -740, when: 'c. 740 a.C.', title: 'Isaías y los profetas', text: 'Oseas, Amós, Isaías y Miqueas anuncian juicio por la injusticia y esperanza de un Siervo.', ref: ['is', 6] },
  { era: 'reinos', year: -722, when: '722 a.C.', title: 'Cae Israel', text: 'Asiria conquista el reino del norte y deporta a su población.', ref: ['2kgs', 17] },
  { era: 'exilio', year: -586, when: '586 a.C.', title: 'Cae Jerusalén', text: 'Babilonia destruye el templo y lleva a Judá al exilio. Jeremías llora y promete un nuevo pacto.', ref: ['2kgs', 25] },
  { era: 'exilio', year: -580, when: 'c. 580 a.C.', title: 'Daniel en Babilonia', text: 'Fieles en tierra extranjera: el horno de fuego, el foso de los leones y las visiones de reinos.', ref: ['dn', 3] },
  { era: 'exilio', year: -538, when: '538 a.C.', title: 'El regreso', text: 'Ciro de Persia permite volver. Se reconstruye el templo (completado en 516 a.C.).', ref: ['ezr', 1] },
  { era: 'exilio', year: -445, when: '445 a.C.', title: 'Nehemías', text: 'Se reconstruyen las murallas de Jerusalén y el pueblo renueva el pacto.', ref: ['ne', 2] },
  { era: 'silencio', year: -400, when: 'c. 430–5 a.C.', title: 'Cuatrocientos años de silencio', text: 'No hay profetas escritos. Pasan los imperios persa, griego y romano y se prepara el mundo para el Mesías.', ref: ['ml', 3] },
  { era: 'jesus', year: -5, when: 'c. 5 a.C.', title: 'Nace Jesús', text: 'El Verbo se hace carne en Belén. Los pastores y los sabios lo reconocen.', ref: ['lk', 2] },
  { era: 'jesus', year: 27, when: 'c. 27 d.C.', title: 'Comienza su ministerio', text: 'Bautizado por Juan, Jesús llama a sus discípulos y anuncia el reino de Dios.', ref: ['mt', 5] },
  { era: 'jesus', year: 30, when: 'c. 30–33 d.C.', title: 'Cruz y resurrección', text: 'Jesús muere por los pecados y resucita al tercer día. Se aparece a sus discípulos.', ref: ['jo', 20] },
  { era: 'iglesia', year: 31, when: 'c. 30–33 d.C.', title: 'Pentecostés', text: 'El Espíritu Santo llega sobre los discípulos y nace la iglesia.', ref: ['act', 2] },
  { era: 'iglesia', year: 35, when: 'c. 34–35 d.C.', title: 'Pablo conoce a Jesús', text: 'El perseguidor de la iglesia se convierte en apóstol a los gentiles.', ref: ['act', 9] },
  { era: 'iglesia', year: 47, when: 'c. 46–57 d.C.', title: 'Los viajes de Pablo', text: 'La buena noticia llega a Asia Menor, Grecia y Roma. Pablo escribe sus cartas.', ref: ['act', 13] },
  { era: 'iglesia', year: 70, when: '70 d.C.', title: 'Destrucción del templo', text: 'Roma destruye Jerusalén, como Jesús lo había anunciado.', ref: ['mt', 24] },
  { era: 'iglesia', year: 95, when: 'c. 95 d.C.', title: 'Apocalipsis', text: 'Juan recibe una visión de Jesús victorioso, escrita para consolar a iglesias perseguidas.', ref: ['re', 1] },
]
