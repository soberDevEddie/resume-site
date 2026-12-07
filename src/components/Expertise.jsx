import resume from '../data/resume'
import SectionHead from './SectionHead'

export default function Expertise() {
  const { expertise } = resume
  if (!expertise.length) return null
  return (
    <section id="expertise" className="section section-tight">
      <div className="wrap">
        <SectionHead eyebrow="Expertise" title="What I do *best*" />
        <div className="expertise-grid">
          {expertise.map((name, i) => (
            <div className="card-soft expertise-card" key={name}>
              <span className="expertise-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
