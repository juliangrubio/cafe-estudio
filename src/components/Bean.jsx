// El grano de café es la unidad de progreso: verde (pendiente), tostado claro (leído tarde),
// tostado oscuro (leído a tiempo) y un grano ámbar con pulso para el día de hoy.
export default function Bean({ state = 'roast', size = 24, className = '' }) {
  return (
    <svg className={`bean bean--${state} ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <ellipse className="bean__body" cx="12" cy="12" rx="9.4" ry="6.6" transform="rotate(-32 12 12)" />
      <path className="bean__crease" d="M5.4 15.9c3.4-.9 4.4-2.7 6.6-3.9s4.2-1.4 6.8-4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
