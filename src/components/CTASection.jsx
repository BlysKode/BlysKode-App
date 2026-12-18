import { useState } from 'react'
import { Check } from 'lucide-react'

const CONTACT_EMAIL = 'info@blyskode.com'
const WEB3FORMS_KEY = '3cb72e6b-caef-404a-8488-f16790ea2b8c'

const SERVICES = [
  'Product Engineering',
  'AI & Automation',
  'Cloud & DevOps',
  'Web or Mobile App',
  'Hire developers',
  'Recruitment',
  'SEO & Digital Marketing',
  'Something else',
]

const BUDGETS = ['Under $5k', '$5k to $15k', '$15k to $50k', 'Over $50k', 'Not sure yet']

const TIMELINES = ['As soon as possible', '1 to 3 months', '3 to 6 months', 'Flexible']

const PROMISES = [
  'Reply from an engineer, not a sales inbox',
  'Written scope and honest estimate in 1 business day',
  'No retainer talk until the work is worth doing',
]

const LABEL = 'mb-1.5 block font-mono text-[12px] tracking-[0.06em] text-muted uppercase'

const EMPTY_FORM = {
  name: '',
  email: '',
  company: '',
  service: SERVICES[0],
  budget: BUDGETS[0],
  timeline: TIMELINES[0],
  message: '',
  botcheck: '',
}

const CALL_URL = 'https://calendly.com/blyskode/30min'

/**
 * The closing block. On the home page the form asks for three things; the
 * contact page passes `detailed` and also collects company, service, budget
 * and timeline. The form is the primary route: it reaches us even when an
 * email client is not set up on the visitor's machine.
 */
export default function CTASection({ titleAs: Title = 'h2', detailed = false }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: detailed
            ? `Project inquiry: ${form.service} (${form.name})`
            : `Project inquiry (${form.name})`,
          from_name: 'Blyskode Website',
          botcheck: form.botcheck,
          Name: form.name,
          'Work Email': form.email,
          // Only send what was actually asked, never an untouched default.
          ...(detailed && {
            Company: form.company,
            Service: form.service,
            Budget: form.budget,
            Timeline: form.timeline,
          }),
          'Project Description': form.message,
        }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
      if (data.success) setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden pt-16 sm:pt-24" >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] bottom-[-35%] h-[70%] bg-[radial-gradient(50%_100%_at_50%_100%,rgba(0,194,232,0.24),transparent_70%)]"
      />
      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16">
        <div>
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
            Two sentences is enough. We read every brief ourselves and come back with a scope, a
            timeline and a number within one business day.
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

        <form
          onSubmit={handleSubmit}
          className="card relative self-start p-5 sm:p-7"
        >
          <p className="text-[20px] font-bold text-ink">Get a scoped estimate</p>
          <p className="mt-1 text-[14px] text-muted">Reply within one business day.</p>

          {/* Honeypot. Humans never see it, bots fill it and get rejected. */}
          <input
            type="text"
            name="botcheck"
            value={form.botcheck}
            onChange={set('botcheck')}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] size-0 opacity-0"
          />

          <div className="mt-5 grid gap-3.5">
            <input
              type="text"
              required
              autoComplete="name"
              aria-label="Your name"
              placeholder="Your name"
              value={form.name}
              onChange={set('name')}
              className="field"
            />
            <input
              type="email"
              required
              autoComplete="email"
              aria-label="Work email"
              placeholder="Work email"
              value={form.email}
              onChange={set('email')}
              className="field"
            />
            {detailed && (
              <>
                <input
                  type="text"
                  autoComplete="organization"
                  aria-label="Company, optional"
                  placeholder="Company (optional)"
                  value={form.company}
                  onChange={set('company')}
                  className="field"
                />
                <div>
                  <label htmlFor="inq-service" className={LABEL}>
                    What you need
                  </label>
                  <select id="inq-service" value={form.service} onChange={set('service')} className="field">
                    {SERVICES.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-budget" className={LABEL}>
                      Budget
                    </label>
                    <select id="inq-budget" value={form.budget} onChange={set('budget')} className="field">
                      {BUDGETS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-timeline" className={LABEL}>
                      Timeline
                    </label>
                    <select id="inq-timeline" value={form.timeline} onChange={set('timeline')} className="field">
                      {TIMELINES.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}
            <textarea
              required
              rows={3}
              aria-label="What is leaking, or what are you building?"
              placeholder="What is leaking, or what are you building?"
              value={form.message}
              onChange={set('message')}
              className="field"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-primary mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending' : 'Send my brief'}
            <span className="arrow" aria-hidden="true">↗</span>
          </button>

          {status === 'success' && (
            <p role="status" className="mt-4 rounded-xl border border-jade/40 bg-jade-wash px-4 py-3 text-[14px] text-[#b6f5cf]">
              Got it. You will hear back from one of us within one business day.
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="mt-4 rounded-xl border border-rose/40 bg-[#2a0f16] px-4 py-3 text-[14px] text-[#fecdd3]">
              That did not send. Please try again, or email us directly at {CONTACT_EMAIL}.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
