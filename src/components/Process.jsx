import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { revealIn } from '../lib/motion'

const PHASES = [
  {
    title: 'Discovery',
    window: '2 to 5 days',
    body: 'Goal, constraints and audience. Written scope and honest estimate.',
  },
  {
    title: 'Architecture',
    window: 'About 1 week',
    body: 'Data model, hosting and build order decided before code.',
  },
  {
    title: 'Build',
    window: 'Weekly cadence',
    body: 'Demo every Friday, tracker open any time, reviewed code.',
  },
  {
    title: 'Launch and run',
    window: 'Ongoing',
    body: 'Staged rollout, monitoring and support after launch.',
  },
]

export default function Process() {
  const root = useRef(null)
  useGSAP(() => revealIn(root.current), { scope: root })

  return (
    <section id="process" ref={root} className="section-home">
      <div className="shell">
        <p className="eyebrow">How we work</p>
        <h2 className="mt-3 text-[1.85rem] sm:text-[2.6rem] lg:text-[3rem]">
          No surprises, by design.
        </h2>

        <ol className="stack-top grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PHASES.map((phase, i) => (
            <li key={phase.title} data-reveal className="card p-5 sm:p-6 sm:pb-9">
              <p aria-hidden="true" className="tnum text-[2rem] leading-tight font-bold text-[#1a6a82]">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-[1.3rem]">{phase.title}</h3>
              <p className="pill mt-3 px-6">{phase.window}</p>
              <p className="mt-4 text-[0.95rem] leading-normal text-body">{phase.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
