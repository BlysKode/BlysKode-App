import { Link } from 'react-router-dom'

/** Compact closing call to action, reused at the bottom of inner pages. */
export default function PageCTA({
  heading = 'Have something you need built?',
  sub = 'Send us the brief, however rough. You get a scope, a timeline and an honest estimate inside one business day.',
}) {
  return (
    <section className="pb-4 sm:pb-8">
      <div className="shell">
        <div className="band-dark rounded-[34px] px-6 py-12 sm:px-12 sm:py-16 lg:px-[72px]">
          <div className="relative grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <h2 className="text-[2rem] leading-[1.1] tracking-tight text-white sm:text-[2.8rem]">
                {heading}
              </h2>
              <p className="mt-4 max-w-[52ch] text-[1rem] leading-[1.65] text-[#b3bdd2]">{sub}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact" className="btn btn-primary">
                Get a scoped estimate{' '}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
              <a
                href="https://calendly.com/blyskode/30min"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Book a 30 minute call
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
