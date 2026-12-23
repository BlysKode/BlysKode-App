import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECT_BY_SLUG } from '../../data/portfolio'

const { sites } = PROJECT_BY_SLUG['web-development-wordpress']
const colors = ['#abcabb', '#b2c8f6', '#ffcc57', '#d1b9fc', '#edada0', '#d4d3ff']

function Gallery() {
  const [active, setActive] = useState(0)
  const touch = useRef(null)
  const reel = useRef(null)
  function select(index) {
    if (reel.current.contains(document.activeElement)) reel.current.focus({ preventScroll: true })
    setActive(index)
  }
  const step = (delta) => select((active + delta + sites.length) % sites.length)
  function swipe(event) {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.clientX
    const dy = event.changedTouches[0].clientY - touch.current.clientY
    touch.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }
  return (
    <section
      className="gallery"
      id="case-studies"
      aria-label="Featured websites"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}
    >
      <div
        className="reel"
        ref={reel}
        tabIndex={-1}
        role="group"
        aria-label="Project previews"
        onTouchStart={(e) => {
          touch.current = e.touches[0]
        }}
        onTouchEnd={swipe}
      >
        {sites.map((site, i) => {
          const offset = ((i - active + sites.length + 2) % sites.length) - 2
          return (
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="print"
              key={site.name}
              data-position={offset}
              style={{ '--tint': colors[i] }}
              tabIndex={offset === 0 ? 0 : -1}
              aria-hidden={offset !== 0}
              aria-label={`Open ${site.name} website in a new tab`}
              onClick={(event) => {
                if (offset !== 0) {
                  event.preventDefault()
                  select(i)
                }
              }}
            >
              <span className="print-title">
                {site.name} <ArrowUpRight size={19} />
              </span>
              <img
                src={site.image.replace('.png', '.webp')}
                alt=""
                draggable="false"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                width="1280"
                height="800"
              />
            </a>
          )
        })}
      </div>
      <div className="shell reel-nav">
        <div className="reel-controls">
          <button onClick={() => step(-1)} aria-label="Previous project">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => step(1)} aria-label="Next project">
            <ArrowRight size={20} />
          </button>
        </div>
        <span aria-live="polite">
          0{active + 1} / 0{sites.length} <b>{sites[active].name}</b>
        </span>
        <Link to="/portfolio">
          All projects <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export default function HomeHero() {
  return (
    <div className="opening">
      <section className="shell headline">
        <h1>
          We build{' '}
          <span className="bloom" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} style={{ '--angle': i * 30 + 'deg' }} />
            ))}
          </span>
          <br />
          <em>digital products.</em>
        </h1>
        <div>
          <p>
            Our Brooklyn studio builds custom apps, AI tools and cloud platforms. See working software every
            week and own the code.
          </p>
          <Link to="/contact">
            Start a project <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
      <Gallery />
    </div>
  )
}
