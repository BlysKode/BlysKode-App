import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import StatusCard from './demo/StatusCard'
import { EASE, prefersReducedMotion } from '../lib/motion'

// [value, label, shorter label for three columns on a phone]
const PROOF = [
  ['1 day', 'to a scoped estimate', 'scoped estimate'],
  ['Weekly', 'working software, demoed', 'demoed software'],
  ['100%', 'code you own', 'code you own'],
]

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap
        .timeline({ defaults: { ease: EASE } })
        .from('.hero-lift', { y: 18, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.05)
        .from('.hero-card', { y: 26, opacity: 0, duration: 0.9 }, 0.2)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="pt-[104px] pb-10 sm:pt-[128px] lg:pt-[140px] lg:pb-7">
      <div className="shell grid items-center gap-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.96fr)] lg:gap-14">
        <div>
          <p className="hero-lift pill px-7">Software engineering partner</p>

          <h1 className="hero-lift mt-4 text-[2.35rem] leading-[1.1] tracking-[-0.03em] sm:mt-5 sm:text-[3.4rem] xl:text-[4rem]">
            Custom software, <span className="lg:block">shipped weekly.</span>
          </h1>

          <p className="hero-lift mt-4 max-w-[36em] text-[1.02rem] leading-[1.5] text-body sm:mt-5 sm:text-[1.15rem]">
            <span className="hidden sm:inline">
              Blyskode is the engineering team founders bring in when a product has to exist.{' '}
            </span>
            Web, mobile, AI and cloud, built in increments you can see running from the first week.
          </p>

          <div className="hero-lift mt-6 grid gap-3 sm:mt-7 sm:flex sm:gap-5">
            <Link to="/contact" className="btn btn-primary sm:px-9">
              Get a scoped estimate
            </Link>
            <a
              href="https://calendly.com/blyskode/30min"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary sm:px-9"
            >
              Book a 30 minute call
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <dl className="hero-lift mt-7 grid grid-cols-3 gap-4 sm:mt-9 sm:flex sm:gap-9">
            {PROOF.map(([value, label, short]) => (
              <div key={value} className="flex flex-col-reverse justify-end">
                <dt className="mt-0.5 text-[0.75rem] leading-snug text-muted sm:text-[0.85rem]">
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </dt>
                <dd className="text-[1.3rem] leading-tight font-bold text-signal-deep sm:text-[1.7rem]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-card">
          <StatusCard />
        </div>
      </div>
    </section>
  )
}
