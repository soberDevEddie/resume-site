import { useEffect, useRef, useState } from 'react'

// A live, scaled-down, non-interactive view of a website. Clicking it opens the site.
const FRAME_W = 1280
const FRAME_H = 800

export default function LivePreview({ url, title }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.3)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = box.current
    const update = () => setScale(el.clientWidth / FRAME_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${title} in a new tab`}
      className="live-preview d-block mb-4 position-relative overflow-hidden"
      ref={box}
      style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}` }}
    >
      {!loaded && <span className="live-preview-badge">Loading live preview…</span>}
      <iframe
        src={url}
        title={`${title} live preview`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
        onLoad={() => setLoaded(true)}
        style={{
          width: FRAME_W,
          height: FRAME_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          opacity: loaded ? 1 : 0,
        }}
      />
      <span className="live-preview-live">● Live</span>
    </a>
  )
}
