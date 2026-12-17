import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Check } from 'lucide-react'
import { revealIn } from '../lib/motion'

const REASONS = [
  {
    title: 'You talk to the people building it',
    body: 'No account manager relaying messages to a team you never meet. The engineers writing your code are in your channel, answering your questions.',
  },
  {
    title: 'We turn down work we cannot estimate',
    body: 'If the brief is too vague to price honestly, we say so and help you tighten it first. A number we invent to win the deal costs you more later.',
  },
  {
    title: 'You own it all from day one',
    body: 'Repositories, cloud accounts, domains and CI live under your organisation. Ending the engagement is a permissions change, not a migration project.',
  },
  {
    title: 'Review and tests are not an upsell',
    body: 'Every change is peer reviewed and covered by tests before it merges, because that is how the work gets done, not a line item you can decline.',
  },
  {
    title: 'The handover is written down',
    body: 'Architecture decisions, runbooks and onboarding notes ship alongside the code, so your next hire is productive without booking time with us.',
  },
  {
    title: 'One contract across the stack',
    body: 'Design, frontend, backend, mobile, infrastructure and QA sit on the same team. Nothing gets dropped in the gap between two vendors.',
  },
]

export default function WhyChooseUs() {
  const root = useRef(null)
  useGSAP(() => revealIn(root.current), { scope: root })

  return (
    <section id="why" ref={root} className="section-home">
      <div className="shell">
        <p className="eyebrow">Why teams stay</p>
        <h2 className="mt-3 text-[1.85rem] leading-[1.12] sm:text-[2.6rem] lg:text-[3rem]">
          The agency complaints, <span className="sm:block">removed.</span>
        </h2>
        <p className="lede mt-4">
          Most of what follows is not clever engineering. It is the operational discipline that
          decides whether a project ends well.
        </p>

        <ul className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <li key={reason.title} data-reveal className="card flex gap-4 p-5 sm:p-6">
              <Check
                size={21}
                strokeWidth={3.4}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-jade"
              />
              <div>
                <h3 className="text-[1.15rem]">{reason.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-normal text-body">{reason.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
