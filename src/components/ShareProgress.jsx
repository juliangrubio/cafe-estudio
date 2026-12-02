import { useEffect, useMemo, useRef } from 'react'
import Icon from './Icon'
import { drawProgressCard } from '../lib/certificate'
import { canvasToBlob, downloadBlob, shareImage, siteUrl, socialLinks } from '../lib/share'
import { beanState } from '../lib/gamification'
import { PLAN } from '../lib/plan'

/** Tarjeta de progreso lista para historias y estados, con enlaces a redes. */
export default function ShareProgress({ state, stats }) {
  const canvasRef = useRef(null)
  const beans = useMemo(() => PLAN.map((d) => beanState(state, d.day, stats)), [state, stats])

  useEffect(() => {
    drawProgressCard(canvasRef.current, {
      name: state.name,
      streak: stats.streak,
      readCount: stats.readCount,
      todayNumber: stats.todayNumber,
      levelName: stats.level.name,
      beans,
    })
  }, [state.name, stats.streak, stats.readCount, stats.todayNumber, stats.level.name, beans])

  const message = stats.streak > 1
    ? `${stats.streak} días seguidos leyendo la Biblia con Café Estudio.`
    : `Voy por el día ${stats.todayNumber} de 365 leyendo la Biblia con Café Estudio.`
  const links = socialLinks(message, siteUrl())

  const withBlob = async (fn) => {
    const blob = await canvasToBlob(canvasRef.current)
    if (blob) fn(blob)
  }

  return (
    <div className="share">
      <canvas ref={canvasRef} className="share__canvas" role="img" aria-label="Vista previa de tu tarjeta de progreso" />
      <div className="share__actions">
        <button type="button" className="btn btn--primary" onClick={() => withBlob((b) => shareImage(b, 'mi-progreso-cafe-estudio.png', message))}>
          <Icon name="share" size={18} /> Compartir tarjeta
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => withBlob((b) => downloadBlob(b, 'mi-progreso-cafe-estudio.png'))}>
          <Icon name="download" size={18} /> Descargar
        </button>
        <div className="share__links">
          <a className="btn btn--ghost btn--sm" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn btn--ghost btn--sm" href={links.x} target="_blank" rel="noreferrer">X</a>
          <a className="btn btn--ghost btn--sm" href={links.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </div>
  )
}
