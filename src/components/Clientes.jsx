import { clients } from '../data/clients.js'
import ClientCard from './ClientCard.jsx'
import './Clientes.css'

export default function Clientes() {
  return (
    <section id="clientes" className="clientes section">
      <div className="container clientes__header">
        <div>
          <span className="section-tag">Clientes trabajados</span>
          <h2 className="section-heading">Marcas con las que he creado contenido</h2>
        </div>
        <p className="section-subtext clientes__hint">
          Toca una tarjeta para ver el proyecto completo: objetivo, formatos y galería de
          piezas.
        </p>
      </div>

      <div className="container clientes__grid">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}

        <a href="#contacto" className="clientes__open-slot">
          <span className="clientes__open-slot-tag">
            <span className="status-dot" />
            Espacio disponible
          </span>
          <h3>¿Tu marca es la próxima?</h3>
          <p>Abierto a nuevos proyectos y esta vacante de contenido.</p>
        </a>
      </div>
    </section>
  )
}
