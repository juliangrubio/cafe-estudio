import { useEffect, useRef, useState } from 'react'
import { createCupScene, webglAvailable } from '../three/cupScene'
import { prefersReducedMotion, ScrollTrigger } from '../lib/motion'
import { CupMark } from './Logo'

function Fallback({ label }) {
  return (
    <div className="cup3d__fallback" role="img" aria-label={label}>
      <CupMark size={140} />
    </div>
  )
}

/**
 * Taza 3D en un <canvas> propio.
 * El canvas se crea dentro del efecto para sobrevivir al doble montaje de React en desarrollo.
 */
export default function Cup3D({ fill = 0.78, book = true, linkScroll = false, label = 'Taza de café junto a una Biblia abierta', className = '' }) {
  const wrapRef = useRef(null)
  const sceneRef = useRef(null)
  const fillRef = useRef(fill)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (!webglAvailable()) {
      setFailed(true)
      return
    }
    const canvas = document.createElement('canvas')
    canvas.className = 'cup3d__canvas'
    canvas.setAttribute('aria-hidden', 'true')
    wrap.append(canvas)

    const scene = createCupScene(canvas, { fill: fillRef.current, book, reducedMotion: prefersReducedMotion() })
    if (!scene) {
      canvas.remove()
      setFailed(true)
      return
    }
    sceneRef.current = scene

    let visible = true
    const sync = () => scene.setActive(visible && !document.hidden)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(wrap)
    document.addEventListener('visibilitychange', sync)

    const trigger = linkScroll
      ? ScrollTrigger.create({ trigger: wrap, start: 'top top', end: 'bottom top', onUpdate: (self) => scene.setScroll(self.progress) })
      : null

    return () => {
      trigger?.kill()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      scene.dispose()
      sceneRef.current = null
      canvas.remove()
    }
  }, [book, linkScroll])

  useEffect(() => {
    fillRef.current = fill
    sceneRef.current?.setFill(fill)
  }, [fill])

  return (
    <div ref={wrapRef} className={`cup3d ${className}`} role="img" aria-label={label}>
      {failed && <Fallback label={label} />}
    </div>
  )
}
