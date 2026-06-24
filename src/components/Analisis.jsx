import { IconChart, IconTarget, IconArrowRight, IconBarChart, IconLayers } from './icons/Icons.jsx'
import './Analisis.css'

const METRICS = [
  {
    icon: <IconChart />,
    title: 'Alcance',
    description: 'Cuántas cuentas vieron el contenido y desde dónde llegaron.',
  },
  {
    icon: <IconBarChart />,
    title: 'Interacciones',
    description: 'Likes, comentarios y compartidos por cada pieza.',
  },
  {
    icon: <IconArrowRight />,
    title: 'Clics',
    description: 'Toques en el enlace, el perfil y los botones de acción.',
  },
  {
    icon: <IconTarget />,
    title: 'Mensajes',
    description: 'Conversaciones y solicitudes de cotización generadas.',
  },
  {
    icon: <IconLayers />,
    title: 'Guardados',
    description: 'Señal de contenido valioso que la gente quiere reencontrar.',
  },
]

export default function Analisis() {
  return (
    <section id="analisis" className="analisis section">
      <div className="container analisis__inner">
        <span className="section-tag">Análisis y mejora</span>
        <h2 className="section-heading">Decisiones basadas en datos, no en suposiciones</h2>
        <p className="section-subtext">
          Reviso periódicamente las métricas de cada publicación para entender qué funciona y
          qué no. Con esos datos ajusto formatos, horarios, ganchos y llamados a la acción,
          proponiendo mejoras concretas en el próximo ciclo de contenido.
        </p>

        <div className="analisis__grid">
          {METRICS.map((metric) => (
            <div key={metric.title} className="analisis__card">
              <span className="analisis__icon">{metric.icon}</span>
              <h3>{metric.title}</h3>
              <p>{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
