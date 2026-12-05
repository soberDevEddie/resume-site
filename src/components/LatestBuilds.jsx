import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Keyboard, Mousewheel, Pagination } from 'swiper/modules'
import LivePreview from './LivePreview'
import resume from '../data/resume'

const CACHE_MS = 60 * 60 * 1000 // GitHub's unauthenticated limit is 60 requests/hour, so cache for an hour

const host = (u) => {
  try {
    return new URL(u).host.replace(/^www\./, '').toLowerCase()
  } catch {
    return ''
  }
}

const prettify = (name) =>
  name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (c) => c.toUpperCase())

async function loadRepos(user) {
  const key = `repos:${user}`
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) || 'null')
    if (cached && Date.now() - cached.t < CACHE_MS) return cached.data
  } catch { /* ignore */ }
  const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=created`)
  if (!res.ok) throw new Error(`GitHub ${res.status}`)
  const data = await res.json()
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data }))
  } catch { /* ignore */ }
  return data
}

export default function LatestBuilds() {
  const { liveFeed, works } = resume
  const [projects, setProjects] = useState([])
  const [swiper, setSwiper] = useState(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    if (!liveFeed) return
    let cancelled = false
    // Already shown in "Things I've built", and this very site, are never repeated here
    const skipHosts = new Set([
      host(window.location.href),
      ...works.items.flatMap((w) => w.links.map((l) => host(l.href))),
    ])
    const keepNames = new Set((liveFeed.alwaysInclude || []).map((n) => n.toLowerCase()))
    const skipNames = new Set((liveFeed.exclude || []).map((n) => n.toLowerCase()))

    loadRepos(liveFeed.github)
      .then((repos) => {
        if (cancelled) return
        const list = repos
          .filter((r) => r.homepage && !r.fork && !r.archived && !r.private)
          .filter((r) => !skipNames.has(r.name.toLowerCase()))
          .filter((r) => !/github\.(com|io)/i.test(r.homepage))
          .filter((r) => keepNames.has(r.name.toLowerCase()) || !skipHosts.has(host(r.homepage)))
          .sort((a, b) => b.created_at.localeCompare(a.created_at))
          .slice(0, liveFeed.limit || 8)
          .map((r) => ({
            name: prettify(r.name),
            description: r.description,
            url: r.homepage.startsWith('http') ? r.homepage : `https://${r.homepage}`,
            repo: r.html_url,
            language: r.language,
            created: r.created_at,
          }))
        setProjects(list)
      })
      .catch(() => {}) // if GitHub is unreachable, the section simply stays hidden

    return () => {
      cancelled = true
    }
  }, [liveFeed, works])

  if (!liveFeed || !projects.length) return null

  return (
    <section id="latest" className="padding-small">
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="mb-3">{liveFeed.eyebrow}</h6>
          <h3 className="my-4">{liveFeed.heading}</h3>
          <p>{liveFeed.blurb}</p>
        </div>

        <div className="latest-wrap position-relative">
          <button
            type="button"
            className="latest-nav latest-prev"
            aria-label="Previous projects"
            disabled={edge.start}
            onClick={() => swiper?.slidePrev()}
          >
            ‹
          </button>
          <button
            type="button"
            className="latest-nav latest-next"
            aria-label="Next projects"
            disabled={edge.end}
            onClick={() => swiper?.slideNext()}
          >
            ›
          </button>
        <Swiper
          className="latest-swiper pb-5"
          modules={[Autoplay, Keyboard, Mousewheel, Pagination]}
          onSwiper={setSwiper}
          onSlideChange={(sw) => setEdge({ start: sw.isBeginning, end: sw.isEnd })}
          onReachEnd={(sw) => setEdge({ start: sw.isBeginning, end: true })}
          onFromEdge={(sw) => setEdge({ start: sw.isBeginning, end: sw.isEnd })}
          grabCursor
          keyboard={{ enabled: true, onlyInViewport: true }}
          // Two-finger trackpad swipes (and shift+scroll) move the carousel; vertical scrolling still scrolls the page
          mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: true }}
        >
          {projects.map((p) => (
            <SwiperSlide key={p.url} className="h-auto">
              <div className="h-100 border border-dark p-3 d-flex flex-column">
                <LivePreview url={p.url} title={p.name} />
                <h5 className="mb-1">{p.name}</h5>
                <div className="small text-black-50 text-uppercase mb-2">
                  {new Date(p.created).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  {p.language ? ` · ${p.language}` : ''}
                </div>
                {p.description && <p className="mb-3 small">{p.description}</p>}
                <div className="mt-auto d-flex gap-4">
                  <a href={p.url} target="_blank" rel="noreferrer" className="fw-bold text-uppercase text-decoration-underline small">
                    Live site ↗
                  </a>
                  <a href={p.repo} target="_blank" rel="noreferrer" className="fw-bold text-uppercase text-decoration-underline small">
                    Code ↗
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        </div>
      </div>
    </section>
  )
}
