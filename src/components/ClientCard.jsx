import { Link } from 'react-router-dom'
import MediaPlaceholder from './MediaPlaceholder.jsx'
import { IconArrowRight } from './icons/Icons.jsx'
import './ClientCard.css'

export default function ClientCard({ client }) {
  return (
    <Link to={`/cliente/${client.id}`} className="client-card">
      <div className="client-card__media">
        <MediaPlaceholder
          src={client.cover.src}
          label="Pieza destacada"
          aspect="1:1"
          variant="dark"
          tag={client.category}
        />
      </div>

      <div className="client-card__body">
        <h3 className="client-card__name">{client.name}</h3>
        <p className="client-card__description">{client.shortDescription}</p>

        <span className="client-card__cta">
          Ver proyecto
          <span className="client-card__arrow">
            <IconArrowRight size={15} />
          </span>
        </span>
      </div>
    </Link>
  )
}
