import resume from '../data/resume'

export default function Hero() {
  const { hero, images, name, title, sobriety } = resume
  return (
    <section id="hero" className="hero mesh">
      <div className="wrap hero-inner">
        {title && <span className="eyebrow-pill">{title}</span>}
        <h1 className="hero-title">
          {hero.headline} <em>{hero.highlight}</em>
        </h1>
        <p className="hero-blurb">{hero.blurb}</p>

        <div className="hero-cta">
          <a href="#contact" className="btn-pill btn-pill-primary">
            Contact me
          </a>
          <a href="#works" className="btn-pill btn-pill-outline">
            See my work
          </a>
        </div>

        {images.banner && (
          <figure className="hero-photo">
            <img src={images.banner} alt={`Portrait of ${name}`} />
            {sobriety && (
              <figcaption className="chip chip-float">
                <span className="chip-dot" /> {sobriety.label}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  )
}
