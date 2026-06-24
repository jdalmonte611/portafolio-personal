import { useEffect, useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { CONTACT } from '../data/contact.js'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Perfil', hash: '#perfil' },
  { label: 'Habilidades', hash: '#habilidades' },
  { label: 'Clientes', hash: '#clientes' },
  { label: 'Planificación', hash: '#planificacion' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToSection = (e, hash) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__monogram">JL</span>
          <span className="navbar__brand-text">
            <strong>José Luis De León</strong>
            <small>{CONTACT.role}</small>
          </span>
        </Link>

        <nav className="navbar__links">
          {NAV_LINKS.map((link) => (
            <a key={link.hash} href={link.hash} onClick={(e) => goToSection(e, link.hash)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          onClick={(e) => goToSection(e, '#contacto')}
          className="btn btn-primary navbar__cta"
        >
          <span className="status-dot" />
          <span>Disponible</span>
        </a>
      </div>
    </header>
  )
}
