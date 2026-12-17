import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { EASE, prefersReducedMotion } from '../../lib/motion'

const TRACKS = [
  { label: 'Discovery and scope', status: 'Done', progress: 100 },
  { label: 'Product build', status: 'In progress', progress: 72 },
  { label: 'AI automation', status: 'In progress', progress: 58 },
  { label: 'Cloud deploy', status: 'Queued', progress: 24 },
]

const RESULTS = [
  ['24.1s', 'push to production'],
  ['0.9s', 'LCP'],
  ['94%', 'coverage'],
]

/** An example of the weekly tracker a client sees. Bars fill once, on load. */
export default function StatusCard() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.track-fill', { scaleX: 0, duration: 1.3, stagger: 0.12, delay: 0.5, ease: EASE })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      role="img"
      aria-label="Example weekly tracker: discovery and scope done, product build and AI automation in progress, cloud deploy queued."
      className="rounded-[24px] border border-line bg-[#091e36] p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-7"
    >
      <div className="hidden items-center gap-3.5 sm:flex">
        <span className="size-3 rounded-full bg-[#f87171]" />
        <span className="size-3 rounded-full bg-[#fbbf24]" />
        <span className="size-3 rounded-full bg-[#34d399]" />
        <span className="ml-3 text-[0.88rem] text-muted">blyskode / platform</span>
        <span className="pill ml-auto px-6">Running</span>
      </div>

      <div className="flex items-center justify-between gap-3 sm:mt-5">
        <p className="text-[1.2rem] font-bold text-ink sm:text-[1.55rem]">This week, shipped</p>
        <span className="pill sm:hidden">Running</span>
      </div>
      <p className="mt-1 hidden text-[0.92rem] text-muted sm:block">Weekly demo ready for review</p>

      <ul className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
        {TRACKS.map((track) => (
          <li key={track.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[0.88rem] font-semibold text-ink-soft sm:text-[0.95rem]">
                {track.label}
              </span>
              <span
                className={`hidden text-[0.84rem] font-medium sm:inline ${
                  track.status === 'Done' ? 'text-jade' : 'text-signal-deep'
                }`}
              >
                {track.status}
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#122f4d] sm:h-2.5">
              <span
                className="track-fill block h-full origin-left rounded-full bg-linear-to-r from-signal to-grad-to"
                style={{ width: `${track.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-7 hidden grid-cols-3 gap-3.5 sm:grid">
        {RESULTS.map(([value, label]) => (
          <div key={label} className="rounded-2xl bg-paper-mute px-4 py-3">
            <p className="tnum text-[1.15rem] leading-tight font-bold text-ink">{value}</p>
            <p className="text-[0.78rem] text-muted">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
