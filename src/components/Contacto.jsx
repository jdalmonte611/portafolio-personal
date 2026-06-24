import { IconMail, IconPhone, IconInstagram } from './icons/Icons.jsx'
import { CONTACT } from '../data/contact.js'
import './Contacto.css'

export default function Contacto() {
  return (
    <section id="contacto" className="contacto section section--soft">
      <div className="container">
        <div className="contacto__panel">
          <span className="contacto__tag">
            <span className="status-dot" />
            Disponible para entrevista
          </span>
          <h2 className="contacto__title">Hagamos crecer tu marca en redes</h2>
          <p className="contacto__subtitle">
            Listo para sumarme como Encargado de Contenido para Redes Sociales. Conversemos.
          </p>

          <div className="contacto__actions">
            <a href={`mailto:${CONTACT.email}`} className="btn btn-secondary">
              <IconMail size={16} />
              {CONTACT.email}
            </a>
            <a href={CONTACT.telHref} className="btn btn-ghost">
              <IconPhone size={16} />
              {CONTACT.phone}
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <IconInstagram size={16} />
              {CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
