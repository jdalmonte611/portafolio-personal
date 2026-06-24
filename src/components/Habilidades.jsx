import SkillCard from './SkillCard.jsx'
import {
  IconImage,
  IconLayers,
  IconCalendar,
  IconPen,
  IconPalette,
  IconMegaphone,
  IconBarChart,
  IconTarget,
} from './icons/Icons.jsx'
import './Habilidades.css'

const SKILLS = [
  {
    icon: <IconImage />,
    title: 'Creación de posts',
    description: 'Diseños para Instagram y Facebook listos para publicar.',
  },
  {
    icon: <IconLayers />,
    title: 'Historias y carruseles',
    description: 'Secuencias que cuentan, educan y mantienen la atención.',
  },
  {
    icon: <IconTarget />,
    title: 'Conceptos para reels',
    description: 'Guiones, ganchos y formatos de tendencia con intención.',
  },
  {
    icon: <IconPen />,
    title: 'Redacción de copies',
    description: 'Textos persuasivos con la voz de cada marca.',
  },
  {
    icon: <IconCalendar />,
    title: 'Calendario de contenido',
    description: 'Planificación semanal consistente y con objetivos.',
  },
  {
    icon: <IconPalette />,
    title: 'Branding visual',
    description: 'Coherencia de color, tipografía y estilo en cada pieza.',
  },
  {
    icon: <IconMegaphone />,
    title: 'Llamados a la acción',
    description: 'CTAs claros que convierten seguidores en clientes.',
  },
  {
    icon: <IconBarChart />,
    title: 'Análisis de métricas',
    description: 'Lectura de resultados para mejorar cada publicación.',
  },
]

export default function Habilidades() {
  return (
    <section id="habilidades" className="habilidades section section--soft">
      <div className="container habilidades__header">
        <span className="section-tag" style={{ justifyContent: 'center' }}>
          Habilidades
        </span>
        <h2 className="section-heading">
          Todo lo que necesita tu marca en redes
        </h2>
        <p className="section-subtext" style={{ margin: '0 auto' }}>
          De la idea al post publicado: estrategia, diseño, copy y medición.
        </p>
      </div>

      <div className="container habilidades__grid">
        {SKILLS.map((skill) => (
          <SkillCard key={skill.title} {...skill} />
        ))}
      </div>
    </section>
  )
}
