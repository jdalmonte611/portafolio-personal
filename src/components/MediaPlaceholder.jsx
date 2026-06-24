import { useState } from 'react'
import './MediaPlaceholder.css'
import { IconImage, IconArrowLeft, IconArrowRight, IconPlay } from './icons/Icons.jsx'

// Convierte "9:16" -> "9 / 16" (sintaxis CSS de aspect-ratio)
function toCssRatio(aspect) {
  const [w, h] = aspect.split(':')
  return `${w} / ${h}`
}

// Detecta si una ruta es de video por su extensión
function isVideoSrc(src) {
  return /\.(mp4|webm|mov|ogg)$/i.test(src)
}

/**
 * Bloque reutilizable para todas las imágenes/videos del portafolio.
 * Si recibe "src" muestra la imagen/video real; si no, muestra un placeholder.
 *
 * Props:
 * - src: ruta de la imagen/video, o un arreglo de rutas para carrusel
 *   (ej. '/images/clients/gigis-cleaning/cover.jpg' o
 *   ['/images/.../1.jpg', '/images/.../2.mp4'])
 * - label: texto descriptivo de lo que debería ir aquí (placeholder y alt de la imagen)
 * - aspect: '9:16' | '4:5' | '4:3' | '1:1'
 * - variant: 'default' | 'dark' | 'circle' | 'flat'
 * - tag: texto corto opcional (ej. formato) mostrado como badge
 */
export default function MediaPlaceholder({
  src,
  label,
  aspect = '4:5',
  variant = 'default',
  tag,
  autoPlayVideo = false,
  className = '',
}) {
  const items = Array.isArray(src) ? src.filter(Boolean) : src ? [src] : []
  const isCarousel = items.length > 1
  const [index, setIndex] = useState(0)
  const current = items[Math.min(index, items.length - 1)]
  const currentIsVideo = current && isVideoSrc(current)

  function goTo(e, newIndex) {
    e.preventDefault()
    e.stopPropagation()
    setIndex((newIndex + items.length) % items.length)
  }

  return (
    <div
      className={`media-placeholder media-placeholder--${variant} ${
        items.length ? 'media-placeholder--has-image' : ''
      } ${className}`}
      style={{ aspectRatio: toCssRatio(aspect) }}
    >
      {tag && <span className="media-placeholder__tag">{tag}</span>}

      {current ? (
        currentIsVideo ? (
          <>
            <video
              className="media-placeholder__image"
              src={current}
              autoPlay={autoPlayVideo}
              loop={autoPlayVideo}
              preload="metadata"
              muted
              playsInline
            />
            {!autoPlayVideo && (
              <span className="media-placeholder__play">
                <IconPlay size={variant === 'flat' ? 12 : 18} />
              </span>
            )}
          </>
        ) : (
          <img className="media-placeholder__image" src={current} alt={label || ''} loading="lazy" />
        )
      ) : (
        <div className="media-placeholder__content">
          <span className="media-placeholder__icon">
            <IconImage size={variant === 'circle' ? 26 : 22} />
          </span>
          {label && <span className="media-placeholder__label">{label}</span>}
        </div>
      )}

      {isCarousel && (
        <>
          <button
            type="button"
            aria-label="Anterior"
            className="media-placeholder__arrow media-placeholder__arrow--left"
            onClick={(e) => goTo(e, index - 1)}
          >
            <IconArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            className="media-placeholder__arrow media-placeholder__arrow--right"
            onClick={(e) => goTo(e, index + 1)}
          >
            <IconArrowRight size={16} />
          </button>
          <div className="media-placeholder__dots">
            {items.map((item, i) => (
              <button
                key={item + i}
                type="button"
                aria-label={`Ir a la pieza ${i + 1}`}
                className={`media-placeholder__dot ${i === index ? 'media-placeholder__dot--active' : ''}`}
                onClick={(e) => goTo(e, i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
