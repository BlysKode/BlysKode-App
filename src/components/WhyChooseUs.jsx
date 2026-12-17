import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { Check } from 'lucide-react'
import { revealIn } from '../lib/motion'

const REASONS = [
  {
    title: 'You talk to builders',
    body: 'Engineers in your channel, not an account manager relaying messages.',
  },
  {
    title: 'Honest estimates',
    body: 'We turn down work we cannot estimate instead of inventing a number.',
  },
  {
    title: 'You own it all',
    body: 'Repos, cloud accounts and domains live under your organisation.',
  },
  {
    title: 'Handover written down',
    body: 'Architecture decisions and runbooks ship with the code.',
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

        <ul className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-2">
          {REASONS.map((reason) => (
            <li key={reason.title} data-reveal className="card flex gap-4 p-5 sm:gap-6 sm:p-6 sm:pb-9">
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
