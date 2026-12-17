import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { Cloud, Code2 } from 'lucide-react'
import { SPECIALIZED_LIST } from '../data/services'
import { revealIn } from '../lib/motion'

const PRACTICES = [
  {
    slug: 'product-engineering',
    title: 'Product Engineering',
    body: 'Web, mobile and custom software built end to end.',
    icon: <Code2 size={26} strokeWidth={2.6} />,
    items: ['Full stack development', 'Mobile applications', 'Custom software', 'Quality assurance'],
    tech: ['React', 'Next.js', 'Node.js'],
  },
  {
    slug: 'ai-automation',
    title: 'AI and Automation',
    body: 'Agentic workflows that remove manual work and reply faster.',
    icon: <span className="text-[1.15rem] font-extrabold">AI</span>,
    items: ['AI engineering and LLMs', 'Workflow automation', 'Machine learning', 'AI product strategy'],
    tech: ['Claude', 'OpenAI', 'Python'],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud and DevOps',
    body: 'Resilient infrastructure, automated delivery, real observability.',
    icon: <Cloud size={25} fill="currentColor" />,
    items: ['Cloud architecture', 'DevOps and CI/CD', 'Kubernetes platforms', 'Observability and cost'],
    tech: ['AWS', 'Azure', 'GCP', 'Docker'],
  },
]

export default function Services() {
  const root = useRef(null)
  useGSAP(() => revealIn(root.current), { scope: root })

  return (
    <section id="services" ref={root} className="section-home">
      <div className="shell">
        <p className="eyebrow hidden sm:block">What we do</p>
        <div className="grid items-center gap-4 sm:mt-3 lg:grid-cols-[1.36fr_1fr] lg:gap-10">
          <h2 className="text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem]">
            Three practices, <span className="sm:block">one accountable team.</span>
          </h2>
          <p className="hidden text-[1.1rem] leading-normal text-body sm:block">
            Most of our work sits where product engineering, applied AI and cloud meet. You get one
            team across all three, so nothing falls between contractors.
          </p>
        </div>

        <div className="mt-4 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-3">
          {PRACTICES.map((practice) => (
            <Link
              key={practice.slug}
              to={`/services/${practice.slug}`}
              data-reveal
              className="card card-hoverable group flex flex-col p-5 pb-7 sm:p-6 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="mb-6 hidden size-14 place-items-center rounded-2xl bg-linear-to-br from-grad-from to-grad-to text-white sm:grid"
              >
                {practice.icon}
              </span>
              <h3 className="text-[1.15rem] lg:text-[1.5rem]">{practice.title}</h3>
              <p className="mt-2 text-[0.94rem] leading-normal text-body lg:text-[1rem]">
                {practice.body}
              </p>

              <ul className="mt-6 hidden space-y-1.5 text-[0.95rem] text-ink-soft sm:block">
                {practice.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-auto hidden pt-5 sm:block">
                <p className="pill w-full gap-3">
                  {practice.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal className="card mt-3.5 p-5 sm:mt-5 sm:p-6 lg:p-7">
          <h3 className="text-[1.15rem]">Also delivered as standalone engagements</h3>
          <ul className="mt-4 grid gap-x-8 gap-y-1 sm:mt-5 sm:grid-cols-2 sm:gap-y-5 lg:grid-cols-3">
            {SPECIALIZED_LIST.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`} className="group block py-2 sm:py-0">
                  <span className="text-[0.98rem] font-semibold text-ink-soft transition-colors group-hover:text-signal">
                    {service.title}
                  </span>
                  <span className="mt-0.5 block text-[0.88rem] leading-snug text-muted">
                    {service.tagline}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
