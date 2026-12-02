import { lazy, Suspense, useCallback, useState } from 'react'

// Three.js y Spline pesan; se descargan aparte del resto de la página.
const Cup3D = lazy(() => import('./Cup3D'))
const SplineScene = lazy(() => import('./SplineScene'))

const SPLINE_URL = import.meta.env.VITE_SPLINE_SCENE_URL

/** Escena de Spline si hay URL configurada; si no (o si falla), la taza propia en Three.js. */
export default function Scene3D({ allowSpline = false, ...props }) {
  const [splineFailed, setSplineFailed] = useState(false)
  const fail = useCallback(() => setSplineFailed(true), [])
  const useSpline = allowSpline && SPLINE_URL && !splineFailed
  return (
    <Suspense fallback={<div className={`cup3d ${props.className || ''}`} aria-hidden="true" />}>
      {useSpline ? <SplineScene url={SPLINE_URL} onFail={fail} /> : <Cup3D {...props} />}
    </Suspense>
  )
}
