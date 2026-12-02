import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from './Icon'
import Logo from './Logo'
import Sheet from './Sheet'
import { Toaster } from './Toast'
import { actions, useStore } from '../lib/store'
import { computeStats } from '../lib/gamification'
import { initSmoothScroll, scrollToTop, ScrollTrigger } from '../lib/motion'
import { CHURCH } from '../data/church'

const PRIMARY = [
  { to: '/', label: 'Inicio', icon: 'home', end: true },
  { to: '/leer', label: 'Leer', icon: 'book' },
  { to: '/estudio', label: 'Estudio', icon: 'cup' },
  { to: '/comunidad', label: 'Comunidad', icon: 'users' },
  { to: '/mesa', label: 'Mi mesa', icon: 'table' },
]

const SECONDARY = [
  { to: '/biblia', label: 'La Biblia', note: 'Lector con búsqueda y apuntes', icon: 'book' },
  { to: '/rutas', label: 'Rutas', note: 'Caminos de aprendizaje', icon: 'route' },
  { to: '/linea-del-tiempo', label: 'Línea del tiempo', note: 'De la creación a Apocalipsis', icon: 'timeline' },
  { to: '/creativo', label: 'Creativo', note: 'Responde con arte', icon: 'pen' },
  { to: '/recursos', label: 'Recursos', note: 'Guías, audios y plantillas', icon: 'library' },
  { to: '/recordatorios', label: 'Recordatorios', note: 'Conecta tu calendario', icon: 'bell' },
  { to: '/certificados', label: 'Certificados', note: 'Lo que ya completaste', icon: 'award' },
]

export default function Shell() {
  const { pathname } = useLocation()
  const state = useStore()
  const stats = useMemo(() => computeStats(state), [state])
  const [menu, setMenu] = useState(false)

  useEffect(() => initSmoothScroll(), [])

  useEffect(() => {
    scrollToTop()
    setMenu(false)
    const t = setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => clearTimeout(t)
  }, [pathname])

  const systemDark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
  const isDark = state.theme === 'dark' || (state.theme === 'system' && systemDark)

  return (
    <div className="shell">
      <a className="skip" href="#main" onClick={(e) => (e.preventDefault(), document.getElementById('main')?.focus())}>
        Saltar al contenido
      </a>

      <header className="header">
        <div className="wrap header__row">
          <Link to="/" className="header__brand" aria-label="Café Estudio, inicio">
            <Logo />
          </Link>

          <nav className="header__nav" aria-label="Principal">
            {PRIMARY.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className="header__link">
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            {state.startDate && (
              <Link to="/mesa" className="streak-pill" aria-label={`Racha: ${stats.streak} días`}>
                <Icon name="steam" size={16} />
                <span>{stats.streak}</span>
              </Link>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={() => actions.setTheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            >
              <Icon name={isDark ? 'sun' : 'moon'} />
            </button>
            <button type="button" className="icon-btn" onClick={() => setMenu(true)} aria-label="Abrir menú" aria-haspopup="dialog">
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <div>
            <Logo />
            <p className="footer__note">{CHURCH.program} es un programa de {CHURCH.name}. {CHURCH.tagline}</p>
          </div>
          <ul className="footer__links">
            {SECONDARY.slice(0, 5).map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <nav className="dock" aria-label="Principal">
        {PRIMARY.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className="dock__item">
            <Icon name={n.icon} size={22} />
            <span>{n.label}</span>
          </NavLink>
        ))}
      </nav>

      <Sheet open={menu} onClose={() => setMenu(false)} title="Más de Café Estudio" className="menu-sheet">
        <ul className="menu">
          {SECONDARY.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="menu__item">
                <Icon name={n.icon} size={22} />
                <span className="menu__text">
                  <strong>{n.label}</strong>
                  <small>{n.note}</small>
                </span>
                <Icon name="right" size={18} />
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>

      <Toaster />
    </div>
  )
}
