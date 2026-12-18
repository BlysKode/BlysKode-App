import { useState } from 'react'
import { Link } from 'react-router-dom'
import Orbit3D from './Orbit3D'

// Each mode swaps the copy, the example workspace and the colour of the 3D
// mark. The workspace is an illustration of what we build, and says so.
const MODES = [
  {
    key: 'reception',
    tab: 'AI receptionist',
    label: 'MODE / 01',
    color: 0x00c2e8,
    accent: '#00c2e8',
    copy: (
      <>
        Custom software, AI and cloud, <strong>demoed every week, owned by you.</strong>
      </>
    ),
    cmd: 'Ask anything: “book Mrs. Carter for Thursday”',
    side: 'Today',
    badge: '3',
    title: 'Today, handled.',
    tag: 'AI RECEPTIONIST · LIVE',
    stats: [
      ['14', 'Calls answered'],
      ['9', 'Jobs booked'],
      ['0', 'Voicemails'],
    ],
    feed: [
      ['☎', <><b>Mrs. Carter</b> booked a drain inspection for Thu 10:30</>, '9:41 PM'],
      ['✉', <>Quote follow up sent to <b>3 open estimates</b></>, '9:38 PM'],
      ['★', <>Review request sent after <b>today’s last job</b></>, '6:02 PM'],
      ['☎', <><b>After hours call</b> answered and scheduled for morning</>, '5:47 PM'],
    ],
    bars: [35, 48, 42, 60, 55, 74, 68, 88, 80, 96, 90, 100],
    tileTitle: 'The call you missed just booked itself.',
    tileCopy: 'Answers, books and texts back, day and night.',
  },
  {
    key: 'mvp',
    tab: 'MVP that launches',
    label: 'MODE / 02',
    color: 0x8b7cff,
    accent: '#8b7cff',
    copy: (
      <>
        Your idea, launched in weeks, <strong>billing, admin and users included.</strong>
      </>
    ),
    cmd: 'Ask anything: “show me this week’s signups”',
    side: 'Launch',
    badge: '1',
    title: 'Launch week.',
    tag: 'MVP · SHIPPING WEEKLY',
    stats: [
      ['Wk 3', 'First users'],
      ['100%', 'Code is yours'],
      ['Weekly', 'Next demo'],
    ],
    feed: [
      ['◆', <><b>Checkout</b> is live, first test payment cleared</>, 'Tue'],
      ['✉', <>Waitlist invite sent to <b>first 50 signups</b></>, 'Mon'],
      ['⚙', <>Admin panel shipped, <b>manage users and plans</b></>, 'Mon'],
      ['★', <>Onboarding trimmed from <b>6 steps to 2</b></>, 'Last wk'],
    ],
    bars: [12, 18, 15, 26, 24, 38, 44, 52, 63, 74, 86, 100],
    tileTitle: 'From idea to paying users, in weeks.',
    tileCopy: 'A real product, ready for paying customers.',
  },
  {
    key: 'cloud',
    tab: 'Cloud & DevOps',
    label: 'MODE / 03',
    color: 0xc8f04a,
    accent: '#c8f04a',
    copy: (
      <>
        AWS and Kubernetes, done right, <strong>ship daily, roll back in minutes.</strong>
      </>
    ),
    cmd: 'Ask anything: “what changed in prod today?”',
    side: 'Platform',
    badge: '0',
    title: 'All green.',
    tag: 'CLOUD & DEVOPS · EKS',
    stats: [
      ['12', 'Deploys today'],
      ['4 min', 'Rollback'],
      ['24/7', 'Monitoring'],
    ],
    feed: [
      ['⚙', <><b>api v2.4.1</b> deployed via GitOps, health checks green</>, '11:02'],
      ['◆', <>Terraform plan approved, <b>no drift detected</b></>, '10:15'],
      ['✉', <>Cost report: <b>idle resources flagged</b> for cleanup</>, '09:00'],
      ['★', <>Alert tuned, <b>noise down, signal up</b></>, 'Yesterday'],
    ],
    bars: [55, 58, 52, 64, 70, 66, 78, 82, 76, 88, 92, 95],
    tileTitle: 'Deploys that stop being scary.',
    tileCopy: 'Pipelines and monitoring that just work.',
  },
  {
    key: 'product',
    tab: 'Custom product',
    label: 'MODE / 04',
    color: 0xff5c39,
    accent: '#ff5c39',
    copy: (
      <>
        Platforms built around <strong>how your team actually works.</strong>
      </>
    ),
    cmd: 'Ask anything: “export this month’s invoices”',
    side: 'Product',
    badge: '2',
    title: 'Your operation, one screen.',
    tag: 'CUSTOM PRODUCT · LIVE',
    stats: [
      ['1', 'Source of truth'],
      ['0', 'Spreadsheets'],
      ['Weekly', 'Next demo'],
    ],
    feed: [
      ['▦', <><b>Dispatch board</b> updated, 6 crews routed for tomorrow</>, '4:20 PM'],
      ['✉', <>Invoice batch sent, <b>paid status syncing live</b></>, '3:05 PM'],
      ['☎', <>Customer portal: <b>new booking request</b> approved</>, '1:48 PM'],
      ['⚙', <>Automation saved the team <b>an afternoon of copy paste</b></>, '11:30 AM'],
    ],
    bars: [40, 44, 50, 47, 58, 62, 70, 66, 78, 84, 90, 98],
    tileTitle: 'Built around your workflow, not a template.',
    tileCopy: 'Tools your team will actually use.',
  },
]

const SIDE = ['▦ Calendar', '☎ Calls', '✉ Inbox', '⚙ Automations']

export default function HomeHero() {
  const [index, setIndex] = useState(0)
  const m = MODES[index]

  // Arrow keys move between tabs, as a tab list should.
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (index + step + MODES.length) % MODES.length
    setIndex(next)
    document.getElementById(`mode-tab-${next}`)?.focus()
  }

  return (
    <header className="hero" id="top">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell">
        <div className="hero-meta">
          <span>
            <span className="live-dot" aria-hidden="true" />
            Taking new projects
          </span>
          <span className="opt">Custom software</span>
          <span className="opt">AI &amp; automation</span>
          <span className="opt">Cloud &amp; DevOps</span>
          <span className="end">
            Estimate in <b>1 business day</b>
          </span>
        </div>

        <h1>
          <span className="row">
            <span>
              Software that <span className="serif">ships</span>
            </span>
          </span>{' '}
          <span className="row">
            <span>every week.</span>
          </span>
        </h1>

        <div className="hero-sub">
          <p aria-live="polite">
            {m.copy} Blyskode is the engineering team growing businesses bring in when software has
            to earn its keep.
          </p>
          <div className="hero-ctas">
            <Link to="/contact" className="btn btn-primary">
              Start a project <span className="arrow" aria-hidden="true">↗</span>
            </Link>
            <a href="#work" className="btn btn-secondary">
              See what we build
            </a>
          </div>
        </div>

        <div className="modes" role="tablist" aria-label="Choose what you need">
          {MODES.map((mode, i) => (
            <button
              key={mode.key}
              id={`mode-tab-${i}`}
              type="button"
              role="tab"
              className="mode"
              aria-selected={i === index}
              aria-controls="mode-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={onKeyDown}
            >
              <i>{String(i + 1).padStart(2, '0')}</i>
              {mode.tab}
            </button>
          ))}
        </div>

        <div className="stage" id="mode-panel" role="tabpanel" aria-labelledby={`mode-tab-${index}`}>
          <div className="product">
            <div className="product-bar" aria-hidden="true">
              <div className="tl">
                <i style={{ background: '#ff5f57' }} />
                <i style={{ background: '#febc2e' }} />
                <i style={{ background: '#28c840' }} />
              </div>
              <div className="cmd">
                <span>⌕</span>
                <span>{m.cmd}</span>
                <kbd>⌘ K</kbd>
              </div>
            </div>
            <div className="product-body">
              <div className="side" aria-hidden="true">
                <div className="lbl">WORKSPACE</div>
                <span className="item on">
                  ◈ {m.side}
                  <span className="n">{m.badge}</span>
                </span>
                {SIDE.map((item) => (
                  <span key={item} className="item">
                    {item}
                  </span>
                ))}
                <div className="foot">
                  Example workspace
                  <br />
                  <b>Built by Blyskode</b>
                  <br />
                  Demo every week
                </div>
              </div>
              <div className="main-pane" key={m.key}>
                <div className="mp-head">
                  <p>{m.title}</p>
                  <span className="tag" style={{ color: m.accent, borderColor: `${m.accent}66` }}>
                    {m.tag}
                  </span>
                </div>
                <dl className="mp-stats">
                  {m.stats.map(([v, k]) => (
                    <div key={k} className="mp-stat flex flex-col-reverse">
                      <dt className="k">{k}</dt>
                      <dd className="v">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="feed">
                  {m.feed.map(([icon, text, time], i) => (
                    <li key={i} className="feed-row">
                      <span className="ic" aria-hidden="true">
                        {icon}
                      </span>
                      <p>{text}</p>
                      <time>{time}</time>
                    </li>
                  ))}
                </ul>
                <div className="bars" aria-hidden="true">
                  {m.bars.map((h, i) => (
                    <i
                      key={i}
                      style={{
                        height: `${h}%`,
                        animationDelay: `${i * 0.045}s`,
                        background: `linear-gradient(180deg, ${m.accent}, ${m.accent}26)`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Orbit3D accent={m.color}>
            <div className="t-top">
              <span>BLYSKODE® · IN 3D</span>
              <span>{m.label}</span>
            </div>
            <div className="t-bot">
              <p>{m.tileTitle}</p>
              <p>{m.tileCopy}</p>
            </div>
            <div className="drag-hint">DRAG TO ROTATE ⟳</div>
          </Orbit3D>
        </div>
        <p className="stage-note">↳ Example workspace, for illustration. Yours is built around how your team works.</p>
      </div>
    </header>
  )
}
