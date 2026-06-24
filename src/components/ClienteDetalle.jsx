import { useState } from 'react'
import { Link } from 'react-router-dom'
import MediaPlaceholder from './MediaPlaceholder.jsx'
import Lightbox from './Lightbox.jsx'
import { IconArrowLeft, IconMail, IconExpand } from './icons/Icons.jsx'
import { CONTACT } from '../data/contact.js'
import './ClienteDetalle.css'

export default function ClienteDetalle({ client }) {
  const [lightboxPiece, setLightboxPiece] = useState(null)

  function openLightbox(piece) {
    if (!piece.src) return
    setLightboxPiece(piece)
  }

  return (
    <article className="cliente-detalle">
      <div className="container">
        <Link to="/" className="btn btn-secondary cliente-detalle__back">
          <IconArrowLeft size={16} />
          Volver al portafolio
        </Link>

        <header className="cliente-detalle__header">
          <div>
            <span className="section-tag">— {client.category}</span>
            <h1 className="cliente-detalle__name">{client.name}</h1>
          </div>
        </header>

        <section className="cliente-detalle__main">
          <div className="cliente-detalle__featured">
            <MediaPlaceholder
              src={client.featured.src}
              label={client.featured.title}
              aspect={client.featured.aspect}
              variant="default"
              tag={`★ Pieza destacada · ${client.featured.format}`}
              autoPlayVideo
            />
          </div>

          <div className="cliente-detalle__info">
            <div className="cliente-detalle__block">
              <span className="section-tag">Objetivo de contenido</span>
              <p className="cliente-detalle__objective">{client.objective}</p>
            </div>

            <div className="cliente-detalle__block">
              <span className="section-tag">Formatos</span>
              <div className="cliente-detalle__chips">
                {client.formats.map((format) => (
                  <span key={format} className="cliente-detalle__chip">
                    {format}
                  </span>
                ))}
              </div>
            </div>

            <div className="cliente-detalle__block">
              <span className="section-tag">Enfoque creativo</span>
              <p className="cliente-detalle__approach">{client.enfoque}</p>
            </div>
          </div>
        </section>

        <section className="cliente-detalle__gallery-section">
          <div className="cliente-detalle__gallery-header">
            <h2 className="section-heading">Más piezas del proyecto</h2>
          </div>

          <div className="cliente-detalle__gallery">
            {client.gallery.map((piece) => (
              <div key={piece.title} className="cliente-detalle__gallery-item">
                <div
                  className={`cliente-detalle__gallery-media ${piece.src ? 'is-clickable' : ''}`}
                  role={piece.src ? 'button' : undefined}
                  tabIndex={piece.src ? 0 : undefined}
                  onClick={() => openLightbox(piece)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openLightbox(piece)
                  }}
                >
                  <MediaPlaceholder
                    src={piece.src}
                    label={piece.title}
                    aspect="1:1"
                    variant="dark"
                    tag={piece.format}
                  />
                  {piece.src && (
                    <span className="cliente-detalle__gallery-expand">
                      <IconExpand size={15} />
                    </span>
                  )}
                </div>
                <p className="cliente-detalle__gallery-title">{piece.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cliente-detalle__cta">
          <div>
            <span className="cliente-detalle__cta-tag">
              <span className="status-dot" />
              Disponible para entrevista
            </span>
            <h3>¿Quieres contenido así para tu marca?</h3>
            <p>Hablemos sobre tus objetivos en redes.</p>
          </div>
          <div className="cliente-detalle__cta-actions">
            <a href={`mailto:${CONTACT.email}`} className="btn btn-secondary">
              <IconMail size={16} />
              Escríbeme
            </a>
            <Link to="/" className="btn btn-ghost">
              <IconArrowLeft size={16} />
              Volver
            </Link>
          </div>
        </section>
      </div>

      {lightboxPiece && (
        <Lightbox
          items={Array.isArray(lightboxPiece.src) ? lightboxPiece.src : [lightboxPiece.src]}
          title={lightboxPiece.title}
          onClose={() => setLightboxPiece(null)}
        />
      )}
    </article>
  )
}
