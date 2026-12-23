import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECT_BY_SLUG } from '../../data/portfolio'
import { SPECIALIZED_LIST } from '../../data/services'
import { FAQS } from '../../data/faq'

import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react'

const PROGRAMS = [
  {
    name: 'Launch',
    sub: 'a new product, to its first paying users',
    body: 'For founders with an idea and a deadline. We focus on the features your first customers need and deliver a working update every week.',
    items: ['Design in week 1', 'Billing and admin included', 'Launched to real users'],
    to: '/services/mvp-development',
    link: 'MVP development',
  },
  {
    name: 'Automate',
    sub: 'calls, bookings and follow ups on autopilot',
    body: 'For businesses losing money to missed calls and manual follow ups. Connect an AI receptionist to your calendar and CRM so callers can book after hours.',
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

const FEATURED = [
  ['event-driven-serverless-fraud-detection', 'Milliseconds', 'to score a live transaction'],
  ['seo-digital-marketing', '6.5K to 17K', 'organic impressions in three months'],
  ['web-development-wordpress', '6 live sites', 'WordPress and WooCommerce, still running'],
]

const STEPS = [
  [
    's1',
    'Day 1',
    'Scope and estimate',
    'One call, then a written scope and a real number the next business day.',
  ],
  [
    's2',
    'Week 1',
    'Something to click',
    'Try a working version of the most important feature and tell us what needs to change.',
  ],
  [
    's3',
    'Every week',
    'The Friday demo',
    'Live software every Friday, against a tracker you can open any time.',
  ],
  [
    's4',
    'Launch',
    'Handover',
    'Staged release and monitoring, then the code, infrastructure and docs are handed to you.',
  ],
]

export function Proof() {
  const [current, setCurrent] = useState(0)
  const change = (direction) => setCurrent((i) => (i + direction + FEATURED.length) % FEATURED.length)
  return (
    <section className="shell chapter" id="case-studies" aria-label="Featured case studies">
      <div className="chapter-heading">
        <h2>Selected work</h2>
        <Link to="/portfolio">
          All projects <ArrowUpRight size={18} />
        </Link>
      </div>
      <div aria-live="polite">
        {FEATURED.map(([slug, metric, detail], index) => {
          const project = PROJECT_BY_SLUG[slug]
          return (
            <Link key={slug} hidden={current !== index} className="feature" to={`/portfolio/${slug}`}>
              <div className="preview">
                <img loading="lazy" src={project.image} alt="" width="740" height="465" />
              </div>
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.tagline}</p>
                <strong>{metric}</strong>
                <p>{detail}</p>
                <b>
                  View case study <ArrowUpRight size={18} />
                </b>
              </div>
            </Link>
          )
        })}
      </div>
      <div className="picker">
        <button onClick={() => change(-1)} aria-label="Previous project">
          <ArrowLeft />
        </button>
        <span>
          0{current + 1} / 0{FEATURED.length}
        </span>
        <button onClick={() => change(1)} aria-label="Next project">
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}

function Guide({ id, label, title, children, link, action }) {
  return (
    <section id={id} className="chapter guide shell">
      <div>
        <span>{label}</span>
        <h2>{title}</h2>
        <Link to={link}>
          {action} <ArrowUpRight size={18} />
        </Link>
      </div>
      <div>{children}</div>
    </section>
  )
}

export function Programs() {
  return (
    <div id="work" className="practices">
      <Guide
        id="programs"
        label="Services"
        title="What do you want to build?"
        link="/services"
        action="Explore all services"
      >
        {PROGRAMS.map((p, i) => (
          <details key={p.name} name="services" open={i === 0}>
            <summary>
              {p.name}
              <small>{p.sub}</small>
            </summary>
            <p>{p.body}</p>
            <ul>
              {p.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to={p.to}>
              {p.link} <ArrowUpRight size={17} />
            </Link>
          </details>
        ))}
        <nav aria-label="Specialist services">
          {SPECIALIZED_LIST.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>
              {s.title}
            </Link>
          ))}
          <Link to="/hire-developers">Hire developers</Link>
        </nav>
      </Guide>
    </div>
  )
}

export function Process() {
  return (
    <div id="why">
      <Guide
        id="process"
        label="Our process"
        title="From first call to full ownership."
        link="/about"
        action="Meet the team"
      >
        <ol>
          {STEPS.map(([key, when, title, body]) => (
            <li key={key}>
              <span>{when}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </Guide>
    </div>
  )
}

export function Questions() {
  return (
    <Guide id="faq" label="FAQ" title="Before we start" link="/contact" action="Ask us a question">
      {FAQS.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </Guide>
  )
}
