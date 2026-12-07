import LivePreview from './LivePreview'

// One project: live preview on top, details underneath. `dark` is the always-dark variant used on the dark band.
export default function ProjectCard({ title, meta, description, tags = [], links = [], previewUrl, image, dark = false }) {
  return (
    <article className={`pcard${dark ? ' pcard-dark' : ''}`}>
      {image ? (
        <img src={image} alt={title} className="pcard-img" />
      ) : (
        previewUrl && <LivePreview url={previewUrl} title={title} />
      )}
      <div className="pcard-body">
        {meta && <div className="pcard-meta">{meta}</div>}
        <h3 className="pcard-title">{title}</h3>
        {description && <p className="pcard-desc">{description}</p>}
        {tags.length > 0 && (
          <ul className="tag-list">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <div className="pcard-links">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`btn-pill btn-pill-sm ${i === 0 ? 'btn-pill-primary' : 'btn-pill-outline'}`}
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
