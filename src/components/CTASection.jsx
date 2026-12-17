import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { revealIn } from '../lib/motion'

const CONTACT_EMAIL = 'blyskode@gmail.com'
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

const LABEL = 'mb-1.5 block text-[0.82rem] font-medium text-[#475a70]'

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

/**
 * The closing panel. On the home page the form asks for three things; the
 * contact page passes `detailed` and also collects company, service, budget
 * and timeline. On a phone the home page links to /contact instead of
 * unrolling a form at the end of a long scroll.
 */
export default function CTASection({ titleAs: Title = 'h2', detailed = false }) {
  const root = useRef(null)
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

  useGSAP(() => revealIn(root.current, { stagger: 0.06 }), { scope: root })

  return (
    <section id="contact" ref={root} className="section-home">
      <div className="shell">
        <div
          data-reveal
          className="band-dark grid gap-8 rounded-[28px] px-5 py-7 sm:px-10 sm:py-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-16 lg:px-[52px]"
        >
          <div>
            <Title className="text-[1.7rem] leading-[1.15] text-white sm:text-[2.4rem] xl:text-[2.7rem]">
              Tell us what you are building.
            </Title>
            <p
              className={`mt-5 max-w-[34em] text-[1.02rem] leading-normal text-white/85 sm:block sm:text-[1.12rem] ${
                detailed ? '' : 'hidden'
              }`}
            >
              Send the brief, however rough. We read every one ourselves and come back with a
              scope, a timeline and a number within one business day.
            </p>

            <ul className={`mt-6 space-y-3.5 sm:block ${detailed ? '' : 'hidden'}`}>
              {PROMISES.map((promise) => (
                <li key={promise} className="flex gap-3 text-[0.98rem] font-medium text-white">
                  <Check size={17} className="mt-1 shrink-0" strokeWidth={2.6} aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>

            {detailed && (
              <a
                href="https://calendly.com/blyskode/30min"
                target="_blank"
                rel="noreferrer"
                className="btn btn-onDark mt-8"
              >
                Book a 30 minute call
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}

            {!detailed && (
              <Link to="/contact" className="btn btn-primary mt-5 w-full sm:hidden">
                Get a scoped estimate
              </Link>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className={`relative self-start rounded-[22px] bg-white p-5 sm:block sm:p-7 ${
              detailed ? '' : 'hidden'
            }`}
          >
            <p className="text-[1.25rem] font-bold text-[#0b1b2f]">Get a scoped estimate</p>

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
                    <select
                      id="inq-service"
                      value={form.service}
                      onChange={set('service')}
                      className="field"
                    >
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
                      <select
                        id="inq-budget"
                        value={form.budget}
                        onChange={set('budget')}
                        className="field"
                      >
                        {BUDGETS.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="inq-timeline" className={LABEL}>
                        Timeline
                      </label>
                      <select
                        id="inq-timeline"
                        value={form.timeline}
                        onChange={set('timeline')}
                        className="field"
                      >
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
                aria-label="What are you building?"
                placeholder="What are you building?"
                value={form.message}
                onChange={set('message')}
                className="field"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary mt-3.5 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending' : 'Send my brief'}
            </button>

            {status === 'success' && (
              <p role="status" className="mt-4 rounded-xl bg-[#e7f8f1] px-4 py-3 text-[0.9rem] text-[#065f46]">
                Got it. You will hear back from one of us within one business day.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-4 rounded-xl bg-[#fdecef] px-4 py-3 text-[0.9rem] text-[#9f1239]">
                That did not send. Please try again, or email us directly at {CONTACT_EMAIL}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
