import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './Lightbox.css'
import { IconArrowLeft, IconArrowRight, IconClose } from './icons/Icons.jsx'

function isVideoSrc(src) {
  return /\.(mp4|webm|mov|ogg)$/i.test(src)
}

/**
 * Modal de vista cercana para una pieza (o carrusel) de la galería.
 * Props:
 * - items: arreglo de rutas (imagen o video) a mostrar
 * - title: título mostrado debajo de la pieza
 * - onClose: callback al cerrar el modal
 */
export default function Lightbox({ items, title, onClose }) {
  const [index, setIndex] = useState(0)
  const current = items[index]
  const hasMultiple = items.length > 1

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length)
      if (hasMultiple && e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length)
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [hasMultiple, items.length, onClose])

  return createPortal(
    <div className="lightbox" onClick={onClose}>
      <button type="button" className="lightbox__close" aria-label="Cerrar" onClick={onClose}>
        <IconClose size={20} />
      </button>

      {hasMultiple && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--left"
          aria-label="Pieza anterior"
          onClick={(e) => {
            e.stopPropagation()
            setIndex((i) => (i - 1 + items.length) % items.length)
          }}
        >
          <IconArrowLeft size={20} />
        </button>
      )}

      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        {isVideoSrc(current) ? (
          <video className="lightbox__media" src={current} controls autoPlay playsInline />
        ) : (
          <img className="lightbox__media" src={current} alt={title || ''} />
        )}

        {title && <p className="lightbox__caption">{title}</p>}

        {hasMultiple && (
          <div className="lightbox__dots">
            {items.map((item, i) => (
              <button
                key={item + i}
                type="button"
                aria-label={`Ir a la pieza ${i + 1}`}
                className={`lightbox__dot ${i === index ? 'lightbox__dot--active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setIndex(i)
                }}
              />
            ))}
          </div>
        )}
      </div>

      {hasMultiple && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--right"
          aria-label="Pieza siguiente"
          onClick={(e) => {
            e.stopPropagation()
            setIndex((i) => (i + 1) % items.length)
          }}
        >
          <IconArrowRight size={20} />
        </button>
      )}
    </div>,
    document.body
  )
}
