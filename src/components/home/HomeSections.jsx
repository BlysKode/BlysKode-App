import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECT_BY_SLUG } from '../../data/portfolio'
import { SPECIALIZED_LIST } from '../../data/services'
import { FAQS } from '../../data/faq'

function SecHead({ kicker, children, note }) {
  return (
    <div className="sec-head">
      <span className="no">{kicker}</span>
      <h2>{children}</h2>
      {note && <p>{note}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------- work */

const BUILDS = [
  {
    tone: 't-cyan',
    what: ['ai'],
    who: 'home',
    tag: 'Home services',
    title: 'The 9pm call, answered',
    body: 'An AI receptionist for home service crews. It answers, books the job and texts the customer back.',
    tags: ['AI voice', 'Booking', 'SMS follow up', 'CRM sync'],
    to: '/services/ai-automation',
  },
  {
    tone: 't-coral',
    what: ['ai', 'product'],
    who: 'clinic',
    tag: 'Clinics',
    title: 'Front desk, minus phone tag',
    body: 'Booking, reminders and intake forms for clinics, so the front desk stops chasing patients.',
    tags: ['Booking', 'Reminders', 'Intake forms'],
    to: '/services/custom-software-development',
  },
  {
    tone: 't-violet',
    what: ['product'],
    who: 'saas',
    tag: 'SaaS founders',
    title: 'An MVP users can pay for',
    body: 'Designed, built and launched in weeks, with billing and an admin panel from day one.',
    tags: ['Web app', 'Billing', 'Admin panel'],
    to: '/services/mvp-development',
  },
  {
    tone: 't-lime',
    what: ['cloud'],
    who: 'ops',
    tag: 'Ops and platform teams',
    title: 'Deploys that stop being scary',
    body: 'AWS, Kubernetes and GitOps done right, with monitoring and a cloud bill that makes sense.',
    tags: ['AWS EKS', 'Terraform', 'GitOps', 'CI/CD'],
    to: '/services/cloud-devops',
  },
]

const WHAT = [
  ['all', 'software'],
  ['ai', 'AI systems'],
  ['product', 'products'],
  ['cloud', 'cloud platforms'],
]
const WHO = [
  ['all', 'growing businesses'],
  ['home', 'home services'],
  ['clinic', 'clinics'],
  ['saas', 'SaaS founders'],
  ['ops', 'ops teams'],
]

export function Work() {
  const [what, setWhat] = useState('all')
  const [who, setWho] = useState('all')
  const matches = (b) => (what === 'all' || b.what.includes(what)) && (who === 'all' || b.who === who)
  const count = BUILDS.filter(matches).length

  return (
    <section id="work" className="sec">
      <div className="shell">
        <SecHead
          kicker="What we build"
          note="The four projects we are asked for most. Each one has to pay for itself, in hours saved or revenue won."
        >
          Built to make money, not slide decks
        </SecHead>

        <p className="filter-line">
          We build{' '}
          <select aria-label="What we build" value={what} onChange={(e) => setWhat(e.target.value)}>
            {WHAT.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>{' '}
          for{' '}
          <select aria-label="Who we build for" value={who} onChange={(e) => setWho(e.target.value)}>
            {WHO.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
          .
        </p>
        <p className="sr-only" aria-live="polite">
          {count} of {BUILDS.length} builds match.
        </p>

        <div className="work">
          {BUILDS.map((b) => (
            <Link key={b.title} to={b.to} className={`tile ${b.tone} ${matches(b) ? '' : 'dim'}`}>
              <p className="idx">{b.tag}</p>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
              <div className="tags">
                {b.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <p className="work-note">
          Not on this list? Most of our projects aren’t.{' '}
          <Link to="/contact">Tell us what you need</Link> and we will say honestly whether we are a fit.
        </p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- why */

const PAINS = [
  ['“We miss calls after hours.”', <><b>We answer it</b>, and book the job.</>],
  ['“Our MVP has been ‘almost done’ for months.”', <><b>We cut, ship,</b> then grow it with users.</>],
  ['“Deploys break things. The cloud bill makes no sense.”', <><b>We rebuild the platform</b> so a release is a non event.</>],
  ['“The last agency kept the code hostage.”', <><b>You own 100%</b>: code, infrastructure and docs.</>],
  ['“We never know what the developers are doing.”', <><b>You get a demo every week</b> and a tracker you can open any time.</>],
  ['“Every estimate turned into a bigger invoice.”', <><b>We price it up front</b>, and say so when a brief is too vague to price.</>],
]

export function Why() {
  return (
    <section id="why" className="why-panel band-dark">
      <SecHead kicker="Why Blyskode" note="Six things we hear on almost every first call, and what we do about each.">
        Why teams switch to us
      </SecHead>
      <p className="why-big">
        Most clients come to us after software has already cost them money: a{' '}
        <span className="hl">missed call</span>, a launch that kept slipping, or an invoice nobody
        expected.
      </p>

      <ul className="pains">
        {PAINS.map(([pain, fix]) => (
          <li key={pain} className="pain">
            <h3>{pain}</h3>
            <p>{fix}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* --------------------------------------------------------------- programs */

const PROGRAMS = [
  {
    name: 'Launch',
    sub: 'a new product, to its first paying users',
    body: 'For founders with an idea and a deadline. We cut the scope to what earns its first users, then build it in weekly slices you can click.',
    items: ['Design in week 1', 'Billing and admin included', 'Launched to real users'],
    to: '/services/mvp-development',
    link: 'MVP development',
  },
  {
    name: 'Automate',
    sub: 'calls, bookings and follow ups on autopilot',
    body: 'For businesses losing money to missed calls and manual follow ups. AI that answers, books and syncs with the tools you already use.',
    items: ['AI receptionist and booking', 'SMS follow up flows', 'CRM and calendar sync'],
    to: '/services/ai-automation',
    link: 'AI & automation',
  },
  {
    name: 'Scale',
    sub: 'deploys, monitoring and the cloud bill',
    body: 'For teams slowed down by infrastructure. Repeatable deploys, monitoring before traffic arrives, and a cloud bill you can explain.',
    items: ['AWS and Kubernetes', 'CI/CD and GitOps', 'Monitoring and cost control'],
    to: '/services/cloud-devops',
    link: 'Cloud & DevOps',
  },
  {
    name: 'Rescue',
    sub: 'a product that is stuck or breaking',
    body: 'For products stuck at 80%. We read the code, tell you plainly what is wrong, then stabilise it and finish the job.',
    items: ['Honest audit, plain language', 'Stable deploys and backups', 'Docs your team can use'],
    to: '/services/product-engineering',
    link: 'Product engineering',
  },
]

function Accordion({ items, className = '', idPrefix }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.key} className={`acc-item ${isOpen ? 'open' : ''}`}>
            <h3>
              <button
                type="button"
                className="acc-head"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="title">{item.title}</span>
                <span className="plus" aria-hidden="true">
                  +
                </span>
              </button>
            </h3>
            {/* Closed answers stay in the HTML, for search engines and for
                find in page, and are only collapsed visually. */}
            <div className="acc-body" id={`${idPrefix}-${i}`}>
              <div>
                <div className="acc-inner">{item.body}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Programs() {
  const items = PROGRAMS.map((p) => ({
    key: p.name,
    title: (
      <>
        {p.name}
        <span className="sub">{p.sub}</span>
      </>
    ),
    body: (
      <>
        <div>
          <p>{p.body}</p>
          <Link to={p.to} className="go">
            {p.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul>
          {p.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </>
    ),
  }))

  return (
    <section id="programs" className="sec">
      <div className="shell">
        <SecHead kicker="Ways to work with us" note="Every engagement starts with a written scope and a fixed estimate, before any work is billed.">
          Four common starting points
        </SecHead>
        <Accordion items={items} idPrefix="program" />

        <nav className="also" aria-label="More services">
          <span>We also take on:</span>
          {SPECIALIZED_LIST.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>
              {s.title}
            </Link>
          ))}
          <Link to="/hire-developers">Hire developers</Link>
        </nav>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- process */

const STEPS = [
  ['s1', 'Day 1', 'Scope and estimate', 'One call, then a written scope and a real number the next business day.'],
  ['s2', 'Week 1', 'Something to click', 'A thin working slice in week one, so you judge software, not slides.'],
  ['s3', 'Every week', 'The Friday demo', 'Live software every Friday, against a tracker you can open any time.'],
  ['s4', 'Launch', 'Handover', 'Staged release and monitoring, then the code, infrastructure and docs are handed to you.'],
]

export function Process() {
  return (
    <section id="process" className="sec">
      <div className="shell">
        <SecHead kicker="Process" note="You see working software every week and can open the project tracker whenever you like.">
          How a project runs
        </SecHead>
        <ol className="process">
          {STEPS.map(([tone, when, title, body]) => (
            <li key={title} className={`step ${tone}`}>
              <div className="when">{when}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>

        <dl className="promises">
          <div className="promise">
            <dt className="sr-only">Scoped estimate</dt>
            <dd>
              <div className="v">
                1<em> day</em>
              </div>
              <h3>Scoped estimate</h3>
              <p>A real number, next business day.</p>
            </dd>
          </div>
          <div className="promise">
            <dt className="sr-only">Working demo</dt>
            <dd>
              <div className="v">
                Every<em> week</em>
              </div>
              <h3>Working demo</h3>
              <p>Progress you can click.</p>
            </dd>
          </div>
          <div className="promise">
            <dt className="sr-only">Code ownership</dt>
            <dd>
              <div className="v">
                100<em>%</em>
              </div>
              <h3>Code ownership</h3>
              <p>Your repository, cloud account and IP.</p>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ proof */

const FEATURED = [
  ['event-driven-serverless-fraud-detection', 'Milliseconds', 'to score a live transaction'],
  ['seo-digital-marketing', '6.5K to 17K', 'organic impressions in three months'],
  ['web-development-wordpress', '6 live sites', 'WordPress and WooCommerce, still running'],
]

export function Proof() {
  return (
    <section id="case-studies" className="sec">
      <div className="shell">
        <SecHead kicker="Case studies" note="Real client projects, with the numbers we are allowed to share.">
          Recent work, still running
        </SecHead>
        <div className="proof">
          {FEATURED.map(([slug, metric, label]) => {
            const p = PROJECT_BY_SLUG[slug]
            return (
              <Link key={slug} to={`/portfolio/${slug}`} className="case">
                <img src={p.image} alt={`${p.title}, a Blyskode project`} loading="lazy" width="640" height="400" />
                <div className="body">
                  <span className="cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.tagline}</p>
                  <p className="metric">{metric}</p>
                  <p>{label}</p>
                </div>
              </Link>
            )
          })}
        </div>
        <Link to="/portfolio" className="proof-link">
          Browse every case study <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- faq */

export function Questions() {
  const items = FAQS.map((f) => ({
    key: f.q,
    title: f.q,
    body: <p>{f.a}</p>,
  }))
  return (
    <section id="faq" className="sec faq">
      <div className="shell">
        <SecHead kicker="FAQ" note="Not covered here? Ask in your brief and we will answer it directly.">
          Questions clients ask us
        </SecHead>
        <Accordion items={items} idPrefix="faq" />
      </div>
    </section>
  )
}
