import { useLocation, useNavigate } from 'react-router-dom'
import MediaPlaceholder from './MediaPlaceholder.jsx'
import { IconMail, IconPhone, IconInstagram, IconArrowRight } from './icons/Icons.jsx'
import { CONTACT } from '../data/contact.js'
import './Hero.css'

export default function Hero() {
  const navigate = useNavigate()
  const location = useLocation()

  const scrollTo = (e, hash) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate(`/${hash}`)
      return
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__badge">
            <span className="status-dot" />
            Portafolio profesional 2026
          </span>

          <h1 className="hero__title">
            Portafolio de <span className="hero__title-gradient">Contenido</span> para Redes
            Sociales
          </h1>

          <p className="hero__subtitle">
            Posts, reels, historias, campañas visuales y contenido comercial para marcas que
            quieren captar atención, comunicar con claridad y generar interacción.
          </p>

          <div className="hero__actions">
            <a href="#contacto" onClick={(e) => scrollTo(e, '#contacto')} className="btn btn-primary">
              <span className="status-dot" />
              Disponible para entrevista
            </a>
            <a href="#clientes" onClick={(e) => scrollTo(e, '#clientes')} className="btn btn-secondary">
              Ver clientes
              <IconArrowRight size={16} />
            </a>
          </div>

          <div className="hero__contacts">
            <a href={`mailto:${CONTACT.email}`} className="hero__contact-pill">
              <IconMail size={16} /> {CONTACT.email}
            </a>
            <a href={CONTACT.telHref} className="hero__contact-pill">
              <IconPhone size={16} /> {CONTACT.phone}
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="hero__contact-pill">
              <IconInstagram size={16} /> {CONTACT.instagramHandle}
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-main">
            <MediaPlaceholder
              src="/images/clients/gigis-cleaning/CleaningParts.mp4"
              label="Reel o pieza destacada"
              aspect="9:16"
              variant="dark"
              autoPlayVideo
            />
          </div>

          <div className="hero__float hero__float--stats">
            <strong>+4</strong>
            <span>marcas activas</span>
          </div>

          <div className="hero__float hero__float--formats">
            <strong>Reels · Posts</strong>
            <span>Historias · Carruseles</span>
          </div>
        </div>
      </div>
    </section>
  )
}
