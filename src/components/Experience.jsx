import resume from '../data/resume'
import SectionHead from './SectionHead'

export default function Experience() {
  const { education, experience } = resume
  return (
    <section id="education" className="section">
      <div className="wrap">
        <SectionHead eyebrow="Experience" title="Where I’ve *worked and learned*" />
        <div className="exp-grid">
          <div className="card-soft">
            <h3 className="card-label">Work experience</h3>
            <ol className="timeline">
              {experience.map((x) => (
                <li key={`${x.period}-${x.place}`}>
                  <span className="chip">{x.period}</span>
                  <h4>{x.title}</h4>
                  <p className="timeline-place">{x.place}</p>
                  <ul className="timeline-bullets">
                    {x.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="card-soft">
            <h3 className="card-label">Education</h3>
            <ol className="timeline">
              {education.map((e) => (
                <li key={`${e.period}-${e.title}`}>
                  <span className="chip">{e.period}</span>
                  <h4>{e.title}</h4>
                  <p className="timeline-place">{e.place}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
