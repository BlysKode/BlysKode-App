import { useRef, useState } from 'react'
import { ArrowLeft, Check, Lock } from 'lucide-react'

const WEB3FORMS_KEY = '3cb72e6b-caef-404a-8488-f16790ea2b8c'
export const CONTACT_EMAIL = 'info@blyskode.com'
const CALL_URL = 'https://calendly.com/blyskode/30min'

const SERVICES = [
  'Web app or website',
  'Mobile app',
  'AI & automation',
  'MVP or SaaS product',
  'Cloud & DevOps',
  'Ecommerce or WooCommerce',
  'UI/UX design',
  'Hire developers',
  'SEO & digital marketing',
  'Something else',
]
const STAGES = [
  'Just an idea',
  'Designs or a spec ready',
  'Existing product needs work',
  'Need developers for my team',
]
const BUDGETS = ['Under $5k', '$5k to $15k', '$15k to $30k', '$30k to $60k', '$60k+', 'Not sure yet']
const TIMELINES = ['As soon as possible', 'Within 1 month', '1 to 3 months', '3 to 6 months', 'Flexible']
// Suggestions only: any country can be typed.
const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'New Zealand', 'Ireland',
  'Germany', 'France', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Sweden',
  'Norway', 'Denmark', 'Finland', 'Spain', 'Portugal', 'Italy', 'Poland', 'Czech Republic',
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Israel',
  'Turkey', 'Egypt', 'South Africa', 'Nigeria', 'Kenya', 'Pakistan', 'India', 'Bangladesh',
  'Sri Lanka', 'Singapore', 'Malaysia', 'Indonesia', 'Philippines', 'Thailand', 'Vietnam',
  'Japan', 'South Korea', 'Hong Kong', 'China', 'Mexico', 'Brazil', 'Argentina', 'Chile',
  'Colombia', 'Peru',
]
const CONTACT_BY = ['Email', 'Phone call', 'WhatsApp']
const SOURCES = ['Google search', 'ChatGPT or another AI', 'LinkedIn', 'Referral', 'Upwork or Clutch', 'Other']

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  country: '',
  company: '',
  website: '',
  contactBy: 'Email',
  services: [],
  stage: '',
  budget: '',
  timeline: '',
  message: '',
  links: '',
  source: '',
  nda: false,
  botcheck: '',
}

const LABEL = 'mb-2 block text-[14px] font-semibold text-ink-soft'
const OPTIONAL = <span className="ml-1 font-normal text-faint">(optional)</span>

/** A group of pill shaped choices backed by real radio or checkbox inputs. */
function Choices({ legend, name, options, value, onChange, multiple = false, required = false, hint }) {
  const type = multiple ? 'checkbox' : 'radio'
  return (
    <fieldset>
      <legend className={LABEL}>
        {legend}
        {required && <span className="text-coral"> *</span>}
        {hint && <span className="ml-2 font-normal text-faint">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, i) => {
          const checked = multiple ? value.includes(option) : value === option
          return (
            <label key={option} className="relative cursor-pointer">
              <input
                type={type}
                name={name}
                value={option}
                checked={checked}
                required={required && !multiple && i === 0}
                onChange={() => onChange(option)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal ${
                  checked
                    ? 'border-signal bg-signal/15 text-white'
                    : 'border-line-strong text-muted hover:border-white/40 hover:text-white'
                }`}
              >
                {checked && <Check size={14} strokeWidth={3} className="text-signal" aria-hidden="true" />}
                {option}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/**
 * Two step project brief. Step one is who you are and how to reach you,
 * step two is the project, budget and timeline. Splitting it keeps a long
 * brief from looking like a wall of fields, and step one alone already
 * gives us enough to reply.
 */
export default function ProjectForm() {
  const [form, setForm] = useState(EMPTY)
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [problem, setProblem] = useState('')
  const stepOne = useRef(null)
  const top = useRef(null)

  const set = (field) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: v }))
  }
  const pick = (field) => (option) => setForm((f) => ({ ...f, [field]: option }))
  const toggleService = (option) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(option)
        ? f.services.filter((s) => s !== option)
        : [...f.services, option],
    }))

  const goTo = (n) => {
    setStep(n)
    setProblem('')
    // Keep the top of the form in view when the step changes on a phone.
    requestAnimationFrame(() => {
      const r = top.current?.getBoundingClientRect()
      if (r && r.top < 70) top.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const next = () => {
    const fields = stepOne.current?.querySelectorAll('input')
    for (const field of fields ?? []) {
      if (!field.checkValidity()) {
        field.reportValidity()
        return
      }
    }
    goTo(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (step === 1) return next()
    if (!form.services.length) {
      setProblem('Pick at least one thing you need.')
      return
    }
    setProblem('')
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project brief: ${form.services.join(', ')} (${form.name}${form.company ? `, ${form.company}` : ''})`,
          from_name: 'Blyskode Website',
          replyto: form.email,
          botcheck: form.botcheck,
          Name: form.name,
          Email: form.email,
          Phone: form.phone,
          Country: form.country,
          'Preferred contact': form.contactBy,
          Company: form.company || 'Not given',
          Website: form.website || 'Not given',
          'What they need': form.services.join(', '),
          'Project stage': form.stage,
          Budget: form.budget,
          Timeline: form.timeline,
          'Project details': form.message,
          'Links or documents': form.links || 'None',
          'How they found us': form.source || 'Not given',
          'NDA first': form.nda ? 'Yes, send an NDA before details' : 'No',
        }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="card relative self-start p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-full bg-jade/15 text-jade">
          <Check size={24} strokeWidth={3} aria-hidden="true" />
        </span>
        <p className="mt-5 text-[22px] font-bold text-ink">Brief received, {form.name.split(' ')[0]}.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          An engineer will read it and reply to <b className="text-ink-soft">{form.email}</b> within
          one business day, with questions or a first scope and estimate.
          {form.nda && ' We will send the NDA first.'}
        </p>
        <dl className="mt-6 grid gap-3 rounded-2xl border border-line-strong p-4 text-[14px] sm:grid-cols-2">
          {[
            ['Need', form.services.join(', ')],
            ['Budget', form.budget],
            ['Timeline', form.timeline],
            ['Contact by', `${form.contactBy}, ${form.phone}`],
            ['Country', form.country],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[12px] tracking-[0.06em] text-faint uppercase">{k}</dt>
              <dd className="mt-0.5 text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[15px] text-muted">Want to talk sooner?</p>
        <a href={CALL_URL} target="_blank" rel="noreferrer" className="btn btn-primary mt-3">
          Book a 30 minute call <span className="arrow" aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    )
  }

  return (
    <form ref={top} onSubmit={handleSubmit} className="card relative self-start p-5 sm:p-7" style={{ scrollMarginTop: 80 }}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[18px] leading-snug font-bold text-ink sm:text-[20px]">Your project brief</p>
        <p className="shrink-0 font-mono text-[12px] tracking-[0.06em] whitespace-nowrap text-faint">STEP {step} / 2</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5" aria-hidden="true">
        <span className="h-1 rounded-full bg-signal" />
        <span className={`h-1 rounded-full transition-colors ${step === 2 ? 'bg-signal' : 'bg-line-strong'}`} />
      </div>
      <p className="mt-3 text-[14px] text-muted">
        {step === 1
          ? 'First, who you are and how to reach you.'
          : 'Now the project. The more you share, the sharper our estimate.'}
      </p>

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

      {step === 1 && (
        <div ref={stepOne} className="mt-6 grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-name" className={LABEL}>
                Full name<span className="text-coral"> *</span>
              </label>
              <input id="pf-name" type="text" required autoComplete="name" placeholder="Jane Carter" value={form.name} onChange={set('name')} className="field" />
            </div>
            <div>
              <label htmlFor="pf-email" className={LABEL}>
                Work email<span className="text-coral"> *</span>
              </label>
              <input id="pf-email" type="email" required autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={set('email')} className="field" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-phone" className={LABEL}>
                Phone or WhatsApp<span className="text-coral"> *</span>
              </label>
              <input
                id="pf-phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                placeholder="+1 555 123 4567"
                pattern="[+()\d\s.\-]{7,}"
                title="A phone number with country code, for example +1 555 123 4567"
                value={form.phone}
                onChange={set('phone')}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="pf-country" className={LABEL}>
                Country<span className="text-coral"> *</span>
              </label>
              <input
                id="pf-country"
                type="text"
                required
                list="pf-countries"
                autoComplete="country-name"
                placeholder="Start typing, e.g. United States"
                value={form.country}
                onChange={set('country')}
                className="field"
              />
              <datalist id="pf-countries">
                {COUNTRIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-company" className={LABEL}>
                Company{OPTIONAL}
              </label>
              <input id="pf-company" type="text" autoComplete="organization" placeholder="Company name" value={form.company} onChange={set('company')} className="field" />
            </div>
            <div>
              <label htmlFor="pf-website" className={LABEL}>
                Current website or app{OPTIONAL}
              </label>
              <input id="pf-website" type="text" inputMode="url" autoComplete="url" placeholder="company.com" value={form.website} onChange={set('website')} className="field" />
            </div>
          </div>
          <Choices
            legend="Best way to reach you"
            name="contactBy"
            options={CONTACT_BY}
            value={form.contactBy}
            onChange={pick('contactBy')}
          />
          <button type="button" onClick={next} className="btn btn-primary mt-2 w-full">
            Next: the project <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 grid gap-6">
          <Choices
            legend="What do you need?"
            hint="Pick all that apply"
            name="services"
            options={SERVICES}
            value={form.services}
            onChange={toggleService}
            multiple
            required
          />
          <Choices legend="Where is the project now?" name="stage" options={STAGES} value={form.stage} onChange={pick('stage')} required />
          <Choices legend="Budget" name="budget" options={BUDGETS} value={form.budget} onChange={pick('budget')} required />
          <Choices legend="Timeline" name="timeline" options={TIMELINES} value={form.timeline} onChange={pick('timeline')} required />

          <div>
            <label htmlFor="pf-message" className={LABEL}>
              Project details<span className="text-coral"> *</span>
            </label>
            <textarea
              id="pf-message"
              required
              minLength={20}
              rows={5}
              placeholder="What should it do, who is it for, and what is not working today? Features, integrations and deadlines all help."
              value={form.message}
              onChange={set('message')}
              className="field"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pf-links" className={LABEL}>
                Links to docs or designs{OPTIONAL}
              </label>
              <input id="pf-links" type="text" placeholder="Figma, Google Doc, Loom" value={form.links} onChange={set('links')} className="field" />
            </div>
            <div>
              <label htmlFor="pf-source" className={LABEL}>
                How did you find us?{OPTIONAL}
              </label>
              <select id="pf-source" value={form.source} onChange={set('source')} className="field">
                <option value="">Choose one</option>
                {SOURCES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-[14px] text-ink-soft">
            <input type="checkbox" checked={form.nda} onChange={set('nda')} className="mt-0.5 size-[18px] shrink-0 accent-[#00c2e8]" />
            Send me an NDA before I share more detail
          </label>

          {problem && (
            <p role="alert" className="rounded-xl border border-rose/40 bg-[#2a0f16] px-4 py-3 text-[14px] text-[#fecdd3]">
              {problem}
            </p>
          )}

          <div className="flex gap-3">
            <button type="button" onClick={() => goTo(1)} className="btn btn-secondary px-5" aria-label="Back to your details">
              <ArrowLeft size={16} aria-hidden="true" />
              Back
            </button>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending' : 'Send my brief'}
              <span className="arrow" aria-hidden="true">↗</span>
            </button>
          </div>

          {status === 'error' && (
            <p role="alert" className="rounded-xl border border-rose/40 bg-[#2a0f16] px-4 py-3 text-[14px] text-[#fecdd3]">
              That did not send. Please try again, or email us at {CONTACT_EMAIL}.
            </p>
          )}
        </div>
      )}

      <p className="mt-5 flex items-center gap-2 text-[13px] text-faint">
        <Lock size={13} aria-hidden="true" />
        Only used to reply to you. Never shared or sold.
      </p>
    </form>
  )
}
