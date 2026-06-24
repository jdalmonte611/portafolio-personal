import './Perfil.css'

const STATS = [
  { value: '4+', label: 'marcas atendidas' },
  { value: '4', label: 'sectores' },
  { value: '100%', label: 'enfoque comercial' },
]

export default function Perfil() {
  return (
    <section id="perfil" className="perfil section">
      <div className="container perfil__inner">
        <div className="perfil__text">
          <span className="section-tag">— Perfil profesional</span>
          <h2 className="section-heading">
            Diseño contenido que conecta marcas con personas
          </h2>
          <p className="perfil__description">
            Creo publicaciones, historias, reels, campañas y piezas visuales para marcas de
            servicios —limpieza, detailing, vehículos y bienes raíces—. Mi enfoque es{' '}
            <strong>captar la atención</strong> en los primeros segundos,{' '}
            <strong>comunicar con claridad</strong> el valor del servicio y{' '}
            <strong>generar interacción</strong> que se convierta en clientes.
          </p>

          <div className="perfil__stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="perfil__stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
