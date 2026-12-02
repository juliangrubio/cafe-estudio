// Certificados y tarjeta de progreso, dibujados en canvas para poder descargarlos como PNG.
// El certificado tiene forma de ticket de cafetería: talón con perforado, sello y código de barras.
import { fullDate } from './dates'

const C = {
  paper: '#EFE7D3',
  ink: '#271B14',
  ink2: '#64544A',
  moss: '#4D6238',
  amber: '#D4861A',
  amberLight: '#F2A93C',
  tile: '#2B1D15',
  onTile: '#EFE5D2',
  crema: '#E6CFA3',
}

const F = {
  display: '"Young Serif", Georgia, serif',
  read: '"Newsreader Variable", Georgia, serif',
  ui: '"Figtree Variable", system-ui, sans-serif',
  mono: '"Spline Sans Mono Variable", ui-monospace, monospace',
}

export async function ensureFonts() {
  if (!document.fonts?.load) return
  await Promise.all([
    document.fonts.load('400 48px "Young Serif"'),
    document.fonts.load('400 24px "Newsreader Variable"'),
    document.fonts.load('italic 400 24px "Newsreader Variable"'),
    document.fonts.load('500 24px "Figtree Variable"'),
    document.fonts.load('500 24px "Spline Sans Mono Variable"'),
  ]).catch(() => {})
}

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  return h >>> 0
}

function rng(seed) {
  let s = seed || 1
  return () => ((s = Math.imul(s ^ (s >>> 15), s | 1) ^ (s + Math.imul(s ^ (s >>> 7), s | 61))), ((s ^ (s >>> 14)) >>> 0) / 4294967296)
}

function fitText(ctx, text, family, maxWidth, startPx, minPx = 40, weight = '400') {
  let px = startPx
  do {
    ctx.font = `${weight} ${px}px ${family}`
    px -= 2
  } while (ctx.measureText(text).width > maxWidth && px > minPx)
}

function wrap(ctx, text, maxWidth) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/** Taza vista desde arriba con vapor. */
function cup(ctx, cx, cy, r) {
  ctx.save()
  ctx.lineCap = 'round'
  ctx.fillStyle = C.onTile
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#4A2C17'
  ctx.beginPath()
  ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(230,207,163,.35)'
  ctx.beginPath()
  ctx.ellipse(cx - r * 0.22, cy - r * 0.26, r * 0.28, r * 0.14, -0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = C.onTile
  ctx.lineWidth = r * 0.22
  ctx.beginPath()
  ctx.arc(cx + r * 1.02, cy, r * 0.34, -Math.PI / 2.2, Math.PI / 2.2)
  ctx.stroke()
  ctx.restore()
}

function bean(ctx, x, y, size, fill, crease) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(-0.55)
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.ellipse(0, 0, size * 0.46, size * 0.32, 0, 0, Math.PI * 2)
  ctx.fill()
  if (crease) {
    ctx.strokeStyle = crease
    ctx.lineWidth = Math.max(1.5, size * 0.07)
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(-size * 0.36, 0)
    ctx.bezierCurveTo(-size * 0.12, -size * 0.1, size * 0.12, size * 0.1, size * 0.36, 0)
    ctx.stroke()
  }
  ctx.restore()
}

function barcode(ctx, code, x, y, w, h, color) {
  const rand = rng(hash(code))
  let cx = x
  ctx.fillStyle = color
  while (cx < x + w) {
    const bar = 2 + Math.floor(rand() * 5)
    if (cx + bar > x + w) break
    ctx.fillRect(cx, y, bar, h)
    cx += bar + 2 + Math.floor(rand() * 5)
  }
}

export async function drawCertificate(canvas, { kicker, title, name, date, code }) {
  await ensureFonts()
  const W = 1600
  const H = 1130
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Fondo (mesa) y ticket
  ctx.fillStyle = C.tile
  ctx.fillRect(0, 0, W, H)
  const M = 56
  const split = 1200
  ctx.fillStyle = C.paper
  roundRect(ctx, M, M, W - M * 2, H - M * 2, 34)
  ctx.fill()

  // Talón
  ctx.save()
  roundRect(ctx, M, M, W - M * 2, H - M * 2, 34)
  ctx.clip()
  ctx.fillStyle = '#E4DAC1'
  ctx.fillRect(split, M, W - split, H - M * 2)
  ctx.restore()

  // Perforado y muescas
  ctx.fillStyle = C.tile
  ctx.beginPath()
  ctx.arc(split, M, 34, 0, Math.PI * 2)
  ctx.arc(split, H - M, 34, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(39,27,20,.38)'
  for (let y = M + 56; y < H - M - 40; y += 24) {
    ctx.beginPath()
    ctx.arc(split, y, 3.6, 0, Math.PI * 2)
    ctx.fill()
  }

  // Cabecera
  const left = M + 90
  cup(ctx, left + 26, M + 112, 26)
  ctx.fillStyle = C.ink
  ctx.font = `500 26px ${F.mono}`
  ctx.letterSpacing = '7px'
  ctx.textBaseline = 'middle'
  ctx.fillText('CAFÉ ESTUDIO', left + 86, M + 112)
  ctx.letterSpacing = '0px'

  ctx.fillStyle = C.moss
  ctx.font = `500 24px ${F.mono}`
  ctx.letterSpacing = '5px'
  ctx.fillText(kicker.toUpperCase(), left, 330)
  ctx.letterSpacing = '0px'

  ctx.fillStyle = C.ink
  ctx.textBaseline = 'alphabetic'
  ctx.font = `400 92px ${F.display}`
  ctx.fillText('Certificado', left, 440)

  ctx.fillStyle = C.ink2
  ctx.font = `italic 400 36px ${F.read}`
  ctx.fillText('Se otorga a', left, 530)

  ctx.fillStyle = C.ink
  fitText(ctx, name || 'Tu nombre', F.display, split - left - 90, 118, 52)
  ctx.fillText(name || 'Tu nombre', left, 650)
  ctx.fillStyle = C.amber
  ctx.fillRect(left, 680, 150, 6)

  ctx.fillStyle = C.ink2
  ctx.font = `italic 400 38px ${F.read}`
  const lines = wrap(ctx, title, split - left - 100)
  lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, left, 756 + i * 52))

  // Pie del cuerpo
  ctx.fillStyle = C.ink
  ctx.font = `500 22px ${F.mono}`
  ctx.letterSpacing = '3px'
  ctx.fillText('FECHA', left, H - M - 118)
  ctx.letterSpacing = '0px'
  ctx.font = `400 34px ${F.read}`
  ctx.fillText(fullDate(date), left, H - M - 70)

  const sx = left + 560
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(sx, H - M - 84)
  ctx.lineTo(sx + 340, H - M - 84)
  ctx.stroke()
  ctx.font = `italic 400 28px ${F.read}`
  ctx.fillStyle = C.ink2
  ctx.fillText('Equipo de Café Estudio', sx, H - M - 44)

  // Talón: sello y código
  const cx = (split + W - M) / 2
  ctx.save()
  ctx.translate(cx, 370)
  ctx.rotate(-0.2)
  ctx.strokeStyle = C.amber
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.arc(0, 0, 118, 0, Math.PI * 2)
  ctx.stroke()
  ctx.lineWidth = 2.5
  ctx.beginPath()
  ctx.arc(0, 0, 102, 0, Math.PI * 2)
  ctx.stroke()
  cup(ctx, -8, -4, 38)
  ctx.fillStyle = C.amber
  ctx.font = `500 17px ${F.mono}`
  ctx.textAlign = 'center'
  ctx.letterSpacing = '4px'
  ctx.fillText('COMPLETADO', 0, 78)
  ctx.restore()

  ctx.textAlign = 'center'
  ctx.fillStyle = C.ink
  ctx.font = `500 20px ${F.mono}`
  ctx.letterSpacing = '3px'
  ctx.fillText('N.º DE REGISTRO', cx, 650)
  ctx.font = `500 30px ${F.mono}`
  ctx.letterSpacing = '2px'
  ctx.fillText(code, cx, 700)
  ctx.letterSpacing = '0px'
  ctx.textAlign = 'left'
  barcode(ctx, code, split + 56, 770, W - M - split - 112, 180, C.ink)
  ctx.textAlign = 'center'
  ctx.fillStyle = C.ink2
  ctx.font = `500 17px ${F.mono}`
  ctx.fillText('CONSERVA ESTE TICKET', cx, 990)
  ctx.textAlign = 'left'
}

const BEAN_COLORS = {
  roast: ['#C98A4B', '#5C3A1E'],
  light: ['#E2BE86', '#8C6A3E'],
  green: ['#7B8A4F', '#4D5A2D'],
  today: ['#F2A93C', '#9A5D0C'],
  future: ['rgba(239,229,210,.14)', null],
}

/** Tarjeta vertical (1080×1350) para compartir en redes. */
export async function drawProgressCard(canvas, { name, streak, readCount, todayNumber, levelName, beans }) {
  await ensureFonts()
  const W = 1080
  const H = 1350
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = C.tile
  ctx.fillRect(0, 0, W, H)
  const glow = ctx.createRadialGradient(W * 0.8, 120, 20, W * 0.8, 120, 700)
  glow.addColorStop(0, 'rgba(242,169,60,.28)')
  glow.addColorStop(1, 'rgba(242,169,60,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  const pad = 84
  cup(ctx, pad + 24, 112, 24)
  ctx.fillStyle = C.onTile
  ctx.textBaseline = 'middle'
  ctx.font = `500 26px ${F.mono}`
  ctx.letterSpacing = '7px'
  ctx.fillText('CAFÉ ESTUDIO', pad + 78, 112)
  ctx.letterSpacing = '0px'

  const big = streak > 0 ? streak : readCount
  const label = streak > 0 ? (streak === 1 ? 'día seguido leyendo' : 'días seguidos leyendo') : readCount === 1 ? 'día de lectura' : 'días de lectura'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = C.amberLight
  ctx.font = `400 330px ${F.display}`
  ctx.fillText(String(big), pad - 8, 520)
  const numW = ctx.measureText(String(big)).width
  ctx.fillStyle = C.onTile
  ctx.font = `500 44px ${F.ui}`
  ctx.fillText(label, pad + Math.min(numW, 520) + 28, 470)

  // Granos
  const cols = 19
  const rows = Math.ceil(365 / cols)
  const size = (W - pad * 2) / cols
  const top = 600
  for (let i = 0; i < 365; i++) {
    const [fill, crease] = BEAN_COLORS[beans[i] || 'future']
    bean(ctx, pad + (i % cols) * size + size / 2, top + Math.floor(i / cols) * size + size / 2, size * 0.78, fill, crease)
  }

  const bottom = top + rows * size + 70
  ctx.fillStyle = C.onTile
  ctx.font = `400 58px ${F.display}`
  ctx.fillText(`Día ${todayNumber} de 365`, pad, bottom)
  ctx.fillStyle = 'rgba(239,229,210,.72)'
  ctx.font = `italic 400 36px ${F.read}`
  ctx.fillText(`${name ? name + ' · ' : ''}Nivel ${levelName}`, pad, bottom + 56)
  ctx.font = `500 22px ${F.mono}`
  ctx.letterSpacing = '4px'
  ctx.fillText('UN CAFÉ, UNA BIBLIA, UN AÑO.', pad, H - 70)
  ctx.letterSpacing = '0px'
}
