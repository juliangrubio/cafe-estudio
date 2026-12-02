import { toast } from '../components/Toast'

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export const canvasToBlob = (canvas, type = 'image/png', quality) =>
  new Promise((resolve) => canvas.toBlob(resolve, type, quality))

export async function copyText(text, message = 'Copiado') {
  try {
    await navigator.clipboard.writeText(text)
    toast(message)
  } catch {
    toast('No se pudo copiar. Selecciona el texto y cópialo a mano.')
  }
}

/** Comparte imagen + texto con la hoja nativa del teléfono; si no existe, descarga la imagen. */
export async function shareImage(blob, filename, text) {
  const file = new File([blob], filename, { type: blob.type })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text })
      return
    } catch (err) {
      if (err?.name === 'AbortError') return
    }
  }
  downloadBlob(blob, filename)
  toast('Imagen descargada. Súbela a tus redes.')
}

export async function shareLink({ title, text, url }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url })
      return
    } catch (err) {
      if (err?.name === 'AbortError') return
    }
  }
  copyText(`${text} ${url}`.trim(), 'Texto copiado para compartir')
}

export const socialLinks = (text, url) => ({
  whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
})

export const siteUrl = () => `${location.origin}${location.pathname}`
