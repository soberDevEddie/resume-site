import resume from '../data/resume'
import SectionHead from './SectionHead'

export default function Skills() {
  const { skills, availableFor } = resume
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Technical skills" title="The tools I *build with*" />

        <div className="skills-grid">
          {skills.map((s) => (
            <div className="card-soft" key={s.group}>
              <h3 className="card-label">{s.group}</h3>
              <ul className="tag-list tag-list-lg">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {availableFor && (
          <div className="available">
            <span className="available-label">{availableFor.heading}</span>
            {availableFor.items.map((item) => (
              <span className="chip chip-solid" key={item}>
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
