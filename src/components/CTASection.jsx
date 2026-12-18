import { Check } from 'lucide-react'
import ProjectForm, { CONTACT_EMAIL } from './ProjectForm'

const CALL_URL = 'https://calendly.com/blyskode/30min'

const PROMISES = [
  'Reply from an engineer, not a sales inbox',
  'Written scope and honest estimate in 1 business day',
  'Happy to sign an NDA before you share details',
]

/**
 * The closing block: the pitch on the left, the two step project brief on
 * the right. The contact page passes `detailed`, which only changes the
 * heading to suit a page of its own.
 */
export default function CTASection({ titleAs: Title = 'h2', detailed = false }) {
  return (
    <section id="contact" className="relative overflow-hidden pt-16 sm:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] bottom-[-35%] h-[70%] bg-[radial-gradient(50%_100%_at_50%_100%,rgba(0,194,232,0.24),transparent_70%)]"
      />
      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="mono-label">No deck. No pressure. One call.</span>
          <Title className="mt-4 text-[26px] leading-[1.25] sm:text-[32px]">
            {detailed ? (
              <>
                Tell us what you are <span className="serif text-coral">building.</span>
              </>
            ) : (
              <>
                Tell us what’s <span className="serif text-coral">leaking.</span>
              </>
            )}
          </Title>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted">
            Two minutes, two short steps. We read every brief ourselves and come back with a
            scope, a timeline and a number within one business day.
          </p>

          <ul className="mt-6 space-y-3">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex gap-3 text-[15px] text-ink-soft">
                <Check size={17} className="mt-0.5 shrink-0 text-signal" strokeWidth={2.6} aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}?subject=Project%20for%20Blyskode`} className="btn btn-secondary">
              {CONTACT_EMAIL} <span className="arrow" aria-hidden="true">↗</span>
            </a>
            <a href={CALL_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
              Book a 30 minute call
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <ProjectForm />
      </div>
    </section>
  )
}
