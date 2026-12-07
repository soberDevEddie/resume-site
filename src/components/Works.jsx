import resume from '../data/resume'
import SectionHead from './SectionHead'
import ProjectCard from './ProjectCard'

const fmt = (d) =>
  d
    ? new Date(`${d.length === 7 ? d + '-01' : d}T12:00:00`).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
    : ''

export default function Works() {
  const { works } = resume
  if (!works.items.length) return null
  const items = [...works.items].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  return (
    <section id="works" className="section">
      <div className="wrap">
        <SectionHead eyebrow={works.eyebrow} title={works.heading} sub={works.blurb} />
        <div className="card-grid">
          {items.map((w) => (
            <ProjectCard
              key={w.title}
              title={w.title}
              meta={fmt(w.date)}
              description={w.description}
              tags={w.tech}
              links={w.links}
              image={w.image}
              previewUrl={w.preview || w.links[0]?.href}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
