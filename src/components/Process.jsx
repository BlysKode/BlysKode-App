import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { revealIn } from '../lib/motion'

const PHASES = [
  {
    title: 'Discovery',
    window: '2 to 5 days',
    body: 'We learn the goal, the constraints and who this is actually for. You leave with a written scope and an estimate we will stand behind, whether or not you hire us.',
    outputs: ['Scope document', 'Fixed estimate', 'Named risks'],
  },
  {
    title: 'Architecture',
    window: 'About 1 week',
    body: 'The expensive decisions get made before anyone writes product code: data model, service boundaries, hosting, and the order we build things in.',
    outputs: ['System design', 'Data model', 'Delivery plan'],
  },
  {
    title: 'Build',
    window: 'Weekly cadence',
    body: 'A demo every Friday against a tracker you can open any time, and code review on every change. Progress is something you watch, not something you are told about.',
    outputs: ['Working software', 'Reviewed pull requests', 'CI pipeline'],
  },
  {
    title: 'Launch and run',
    window: 'Ongoing',
    body: 'Staged rollout behind flags, monitoring wired up before traffic arrives, and a support agreement so there is a name attached when something needs attention at 2am.',
    outputs: ['Staged release', 'Alerting and dashboards', 'Support agreement'],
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
        <p className="lede mt-4">
          Four phases. Each one ends with something you can read, run or reject, so you are never
          asked to trust progress you cannot see.
        </p>

        <ol className="stack-top grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {PHASES.map((phase, i) => (
            <li key={phase.title} data-reveal className="card flex flex-col p-5 sm:p-6">
              <p aria-hidden="true" className="tnum text-[2rem] leading-tight font-bold text-[#1a6a82]">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-[1.3rem]">{phase.title}</h3>
              <p className="pill mt-3 self-start px-6">{phase.window}</p>
              <p className="mt-4 text-[0.95rem] leading-normal text-body">{phase.body}</p>
              <ul className="mt-auto space-y-1 pt-5 text-[0.9rem] text-ink-soft">
                {phase.outputs.map((output) => (
                  <li key={output}>{output}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
