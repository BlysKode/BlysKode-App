import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { ArrowRight } from 'lucide-react'
import { PROJECT_BY_SLUG } from '../data/portfolio'
import { revealIn } from '../lib/motion'

/** Selected work, stated as outcomes. Each card links to its case study. */
const FEATURED = [
  ['event-driven-serverless-fraud-detection', 'Milliseconds', 'to score a live transaction'],
  ['seo-digital-marketing', '6.5K to 17K', 'organic impressions in three months'],
  ['web-development-wordpress', 'US and UK', 'clients on live WooCommerce stores'],
]

export default function Results() {
  const root = useRef(null)
  useGSAP(() => revealIn(root.current), { scope: root })

  return (
    <section id="work" ref={root} className="section-home">
      <div className="shell">
        <p className="eyebrow">Selected work</p>
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem]">
            Shipped, running, <span className="sm:block">and measurable.</span>
          </h2>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 py-2 text-[0.95rem] font-semibold whitespace-nowrap text-signal"
          >
            Browse every project
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-3">
          {FEATURED.map(([slug, metric, metricLabel]) => {
            const project = PROJECT_BY_SLUG[slug]
            return (
              <Link
                key={slug}
                to={`/portfolio/${slug}`}
                data-reveal
                className="card card-hoverable group flex flex-col overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={`${project.title}, a Blyskode project`}
                  loading="lazy"
                  width="640"
                  height="400"
                  className="aspect-[16/10] w-full border-b border-line bg-paper-mute object-cover object-top"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[0.8rem] font-medium text-muted">{project.category}</p>
                  <h3 className="mt-2 text-[1.15rem] leading-snug">{project.title}</h3>
                  <p className="mt-2 text-[0.94rem] leading-normal text-body">{project.tagline}</p>
                  <div className="mt-auto pt-5">
                    <p className="text-[1.3rem] leading-tight font-bold text-signal-deep">{metric}</p>
                    <p className="mt-0.5 text-[0.85rem] text-muted">{metricLabel}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-signal">
                    Read the case study
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
