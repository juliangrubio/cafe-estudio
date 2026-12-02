# Café Estudio

Programa de la iglesia para conocer la Palabra de Dios: leer la Biblia en 365 días, estudiar con cursos y crecer en comunidad.
Mobile first. Taza 3D con Three.js (Spline opcional), scroll suave con Lenis y GSAP.

## Para correrlo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/ (hosting estático: GitHub Pages, Netlify, Vercel…)
```

El sitio usa `HashRouter` y rutas relativas, así que funciona en cualquier hosting estático sin configurar reescrituras.

## La Biblia

Se usa la RVR 1909 de `es_rvr.json` (66 libros, 1.189 capítulos, 31.102 versículos; dominio público).
`public/data/biblia.json` se genera con:

```bash
npm run bible -- /ruta/a/es_rvr.json            # moderniza la ortografía (á → a, fué → fue, JEHOVA → Jehová)
npm run bible -- /ruta/a/es_rvr.json --original # deja el texto tal cual
```

El mismo comando escribe `src/data/structure.json` (versículos por capítulo), que se usa para repartir la lectura.
Para cambiar de traducción, pasa otro JSON con el mismo formato (`[{ abbrev, chapters: [[versículos]] }]`, en el orden de los 66 libros) y vuelve a ejecutarlo.

## Dónde se edita el contenido

Todo el contenido está en `src/data/` y no hace falta tocar componentes:

| Archivo | Qué contiene |
| --- | --- |
| `church.js` | Nombre de la iglesia, **enlace del grupo de WhatsApp**, dirección, horarios, destinatarios del buzón. **Reemplazar los datos de muestra.** |
| `courses.js` | Cursos y lecciones (video de YouTube con `video: 'ID'`, audio con `audio: 'URL.mp3'`). Contenido de muestra. |
| `groups.js` | Grupos pequeños (de 5 a 10 personas). Muestra. |
| `resources.js` | Centro de recursos. Sin `url` se muestra «Próximamente». |
| `paths.js` | Rutas de aprendizaje. |
| `questions.js` | Preguntas guiadas por género y **apuntes de contexto por capítulo** (`CHAPTER_NOTES`). Agregar más es la forma más directa de enriquecer la lectura. |
| `books.js` | Los 66 libros: autor, fecha, tema y versículo clave (el texto sale de la Biblia cargada). |
| `timeline.js` | Línea del tiempo bíblica. |
| `creative.js` | Propuestas creativas (rotan una por semana). |

## Plan de 365 días

Va de Génesis 1 a Apocalipsis 22 sin saltos. Se reparte por **cantidad de versículos** y no por capítulos, así ningún día es mucho más largo que otro (entre 28 y 176 versículos; el Salmo 119 ocupa su propio día). Lo calcula `src/lib/planBuilder.js`.

## 3D y Spline

- Por defecto se usa una escena propia en Three.js (`src/three/cupScene.js`): taza con café animado, vapor, Biblia abierta, hojas y granos. No depende de archivos externos.
- Para usar una escena de Spline: en Spline, **Export → Code → Vanilla JS**, copia la URL del `.splinecode` y ponla en `.env` como `VITE_SPLINE_SCENE_URL` (ver `.env.example`). Si la carga falla, vuelve sola a la taza propia.
- Si el dispositivo no tiene WebGL o el usuario prefiere menos movimiento, se muestra una versión estática.

## Qué es de prueba y qué falta para producción

Hoy **no hay servidor**. El progreso de cada persona (lecturas, racha, respuestas, apuntes, cursos, creaciones, mensajes) se guarda en `localStorage` de su navegador. Por eso:

- **Buzón privado**: la pantalla y el flujo están hechos, pero el mensaje **no llega a nadie** todavía. Hace falta un backend (por ejemplo Supabase o Firebase) con inicio de sesión y una vista para que el equipo pastoral responda. Al conectarlo, cambiar `BACKEND_CONNECTED` en `src/data/church.js`.
- **Grupos pequeños**: los cupos son de muestra; «Unirme» solo se guarda en el dispositivo.
- **Cuaderno creativo**: es privado y local. Compartir con la comunidad también requiere backend (y moderación).
- **Certificados**: se generan en el navegador (PNG). Sin servidor no hay forma de verificar un código de registro.

El estado vive en `src/lib/store.js`; cuando haya backend, ese es el único lugar que hay que adaptar.

## Lo que ya funciona sin servidor

- Recordatorios: enlace **«Agregar a Google Calendar»** (evento repetido) y archivo `.ics` para otros calendarios.
- Compartir progreso: tarjeta de imagen lista para historias, hoja de compartir nativa en el teléfono y enlaces a WhatsApp, X y Facebook.
- Grupo de WhatsApp: botón con el enlace de `church.js`.
- Búsqueda en toda la Biblia, resaltado y apuntes por versículo.

## Estructura

```
src/
  pages/        una pantalla por ruta
  components/   Shell (menú), Passage (texto bíblico), BeanMap (granos), Cup3D, Sheet…
  lib/          store, plan, gamificación, Biblia, calendario, certificados, movimiento
  data/         contenido editable
  three/        escena 3D
  styles/       tokens (colores, tipografías), base, ui, pages
scripts/        prepare-bible.mjs
```

## Diseño

Concepto: la mesa de un café. Tarjetas con forma de guijarro, el progreso medido en granos de café (verde → tostado), certificados con forma de ticket y una taza 3D como protagonista.
Los colores y las tipografías están en `src/styles/tokens.css`; hay tema claro y oscuro que sigue al dispositivo y se puede cambiar desde el encabezado.
Tipografías: Young Serif (títulos), Figtree (interfaz), Newsreader (texto bíblico) y Spline Sans Mono (datos), incluidas con `@fontsource` (sin pedir nada a Google).
