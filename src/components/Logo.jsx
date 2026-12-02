export function CupMark({ size = 30, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M22 16c-3-3 3-5 0-9M31 16c-3-3 3-5 0-9" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="38" r="17" fill="currentColor" />
      <circle cx="30" cy="38" r="12" fill="var(--bg)" />
      <ellipse cx="25" cy="33" rx="5" ry="2.6" transform="rotate(-24 25 33)" fill="currentColor" opacity=".35" />
      <path d="M47 32c7 0 7 12 0 12" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <CupMark size={30} />
      <span className="logo__text">
        Café<span className="logo__dot" aria-hidden="true" /> Estudio
      </span>
    </span>
  )
}
