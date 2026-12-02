import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap page">
      <header className="page__head">
        <p className="eyebrow">Error 404</p>
        <h1 className="h1">Esta mesa está vacía</h1>
        <p className="lede">No encontramos la página que buscas. Puede que el enlace haya cambiado.</p>
        <Link to="/" className="btn btn--primary">
          Volver al inicio
        </Link>
      </header>
    </div>
  )
}
