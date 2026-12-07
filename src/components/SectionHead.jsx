// Centered section heading: "— EYEBROW —" over a big title. Wrap words in *stars* to give them the accent gradient.
export default function SectionHead({ eyebrow, title, sub, dark = false }) {
  const parts = String(title).split(/\*(.+?)\*/g)
  return (
    <div className={`section-head${dark ? ' section-head-dark' : ''}`}>
      {eyebrow && <span className="eyebrow-lines">{eyebrow}</span>}
      <h2>
        {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}
      </h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}
