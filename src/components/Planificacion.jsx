import './Planificacion.css'

const WEEK_PLAN = [
  {
    day: 'Lunes',
    type: 'Reel educativo / motivacional',
    objective: 'Generar alcance y nuevos seguidores',
  },
  {
    day: 'Martes',
    type: 'Carrusel de servicio',
    objective: 'Mostrar oferta y beneficios',
  },
  {
    day: 'Miércoles',
    type: 'Historia interactiva (encuesta / quiz)',
    objective: 'Aumentar la interacción',
  },
  {
    day: 'Jueves',
    type: 'Antes / después o testimonio',
    objective: 'Construir confianza',
  },
  {
    day: 'Viernes',
    type: 'Reel de tendencia / POV',
    objective: 'Alcance y guardados',
  },
  {
    day: 'Sábado',
    type: 'Promoción + CTA de cotización',
    objective: 'Generar mensajes y clics',
  },
  {
    day: 'Domingo',
    type: 'Comunidad / detrás de cámara',
    objective: 'Fidelizar a la audiencia',
  },
]

export default function Planificacion() {
  return (
    <section id="planificacion" className="planificacion section section--soft">
      <div className="container planificacion__header">
        <span className="section-tag" style={{ justifyContent: 'center' }}>
          Planificación de contenido
        </span>
        <h2 className="section-heading">Calendario semanal con propósito</h2>
        <p className="section-subtext" style={{ margin: '0 auto' }}>
          Cada día tiene un formato y un objetivo claro para mantener presencia constante.
        </p>
      </div>

      <div className="container">
        <div className="planificacion__table">
          <div className="planificacion__row planificacion__row--head">
            <span>Día</span>
            <span>Tipo de contenido</span>
            <span>Objetivo</span>
          </div>
          {WEEK_PLAN.map((row) => (
            <div key={row.day} className="planificacion__row">
              <span className="planificacion__day">{row.day}</span>
              <span>{row.type}</span>
              <span className="planificacion__objective">{row.objective}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
