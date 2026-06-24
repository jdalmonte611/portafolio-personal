import './SkillCard.css'

export default function SkillCard({ icon, title, description }) {
  return (
    <div className="skill-card">
      <span className="skill-card__icon">{icon}</span>
      <h3 className="skill-card__title">{title}</h3>
      <p className="skill-card__description">{description}</p>
    </div>
  )
}
