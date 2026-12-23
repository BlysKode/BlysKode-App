import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROJECT_BY_SLUG } from '../../data/portfolio'

const project = PROJECT_BY_SLUG['web-development-wordpress']
const sites = project.sites

function Showcase() {
  const [index, setIndex] = useState(0)
  const site = sites[index]
  const change = (step) => setIndex((i) => (i + step + sites.length) % sites.length)
  function tilt(event) {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--turn', ((event.clientX - rect.left) / rect.width - 0.5) * 15 + 'deg')
    el.style.setProperty('--lift', (0.5 - (event.clientY - rect.top) / rect.height) * 9 + 'deg')
  }
  return (
    <section className="showcase" id="case-studies" aria-label="Selected websites">
      <div
        className="display-area"
        onPointerMove={tilt}
        onPointerLeave={(e) => e.currentTarget.removeAttribute('style')}
      >
        <svg className="contours" viewBox="0 0 600 500" fill="none" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={i}
              d={`M ${-130 + i * 20} 540 C ${130 + i * 20} 0 ${540 + i * 10} 560 ${450 + i * 16} -80`}
              stroke="white"
              strokeOpacity=".38"
            />
          ))}
        </svg>
        <div className="laptop">
          <div className="screen">
            <img
              key={site.name}
              fetchPriority="high"
              src={site.image.replace('.png', '.webp')}
              alt={site.name + ' website'}
              width="1280"
              height="800"
            />
          </div>
          <div className="deck">
            <div className="keys" />
            <div className="trackpad" />
          </div>
        </div>
      </div>
      <div className="caption">
        <Link aria-live="polite" to={`/portfolio/${project.slug}`}>
          <small>Featured work / 0{index + 1}</small>
          <strong>
            {site.name} <ArrowUpRight size={18} />
          </strong>
        </Link>
        <button aria-label="Previous project" onClick={() => change(-1)}>
          <ArrowLeft size={19} />
        </button>
        <button aria-label="Next project" onClick={() => change(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
    </section>
  )
}

export default function HomeHero() {
  return (
    <div className="opening">
      <div className="shell pitch-grid">
        <section className="pitch">
          <span className="studio-label">Brooklyn, NY · Software studio</span>
          <h1>
            Software built
            <br />
            around your
            <br />
            <em>
              business.
              <svg viewBox="0 0 320 22" aria-hidden="true">
                <path
                  d="M3 18Q123 -5 314 11Q249 10 216 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p>
            We build custom apps, automate routine work with AI and manage your cloud infrastructure. You get
            a demo every week and own all the code.
          </p>
          <div className="pitch-links">
            <Link to="/contact">
              Get an estimate <ArrowUpRight size={19} />
            </Link>
            <Link to="/portfolio">
              See our work <ArrowRight size={18} />
            </Link>
          </div>
          <small>
            <Clock3 size={15} /> Written estimate in one business day
          </small>
        </section>
        <Showcase />
      </div>
    </div>
  )
}
