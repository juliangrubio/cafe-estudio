import { useEffect, useRef } from 'react'

/**
 * Escena de Spline. Se activa solo si defines VITE_SPLINE_SCENE_URL (ver .env.example);
 * si falla la carga, avisa con `onFail` para volver a la taza propia.
 */
export default function SplineScene({ url, onFail, label = 'Escena 3D interactiva' }) {
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = document.createElement('canvas')
    canvas.className = 'cup3d__canvas'
    canvas.setAttribute('aria-hidden', 'true')
    wrap.append(canvas)

    let app = null
    let dead = false
    import('@splinetool/runtime')
      .then(async ({ Application }) => {
        if (dead) return
        app = new Application(canvas)
        await app.load(url)
      })
      .catch(() => !dead && onFail?.())

    return () => {
      dead = true
      app?.dispose?.()
      canvas.remove()
    }
  }, [url, onFail])

  return <div ref={wrapRef} className="cup3d cup3d--spline" role="img" aria-label={label} />
}
