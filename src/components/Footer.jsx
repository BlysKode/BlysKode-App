import { Link } from 'react-router-dom'
import Brand from './Brand'
import { HIRE_LIST } from '../data/hire'

// Every hire page is linked here because the top bar no longer carries them.
// The footer is the one place that reaches them from every page.
const COLUMNS = [
  {
    heading: 'Services',
    links: [
      { label: 'Product Engineering', to: '/services/product-engineering' },
      { label: 'AI & Automation', to: '/services/ai-automation' },
      { label: 'Cloud & DevOps', to: '/services/cloud-devops' },
      { label: 'Web Development', to: '/services/web-development' },
      { label: 'Mobile App Development', to: '/services/mobile-app-development' },
      { label: 'SaaS Development', to: '/services/saas-development' },
      { label: 'MVP Development', to: '/services/mvp-development' },
      { label: 'WooCommerce development', to: '/woocommerce-development' },
      { label: 'All services', to: '/services' },
    ],
  },
  {
    heading: 'Hire developers',
    links: [
      ...HIRE_LIST.map((r) => ({ label: r.role, to: `/hire-developers/${r.slug}` })),
      { label: 'All roles', to: '/hire-developers' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Work', to: '/portfolio' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

const LINK = 'inline-block py-1.5 transition-colors hover:text-signal'

export default function Footer() {
  return (
    <footer className="shell pt-8 pb-24 sm:pt-10 sm:pb-12">
      <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1fr_0.7fr]">
        <div className="col-span-2 lg:col-span-1">
          <Brand />
          <p className="mt-4 text-[0.92rem] font-medium text-ink-soft">
            Custom software, shipped weekly. Brooklyn, New York.
          </p>
          <p className="mt-2 max-w-[40ch] text-[0.9rem] leading-relaxed text-muted">
            A software engineering partner. We design, build and run web, mobile, AI and cloud
            software for founders and product teams.
          </p>
          <ul className="mt-4 text-[0.92rem] text-ink-soft">
            <li>
              <a href="mailto:info@blyskode.com" className={LINK}>
                info@blyskode.com
              </a>
            </li>
            <li>
              <a href="tel:+13473667437" className={LINK}>
                +1 (347) 366 7437
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/blyskode"
                target="_blank"
                rel="noreferrer"
                className={LINK}
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        {COLUMNS.map((column, i) => (
          <nav
            key={column.heading}
            aria-label={column.heading}
            className={i === COLUMNS.length - 1 ? 'col-span-2 lg:col-span-1' : ''}
          >
            <h2 className="text-[0.9rem] font-bold tracking-normal text-[#7dd3fc]">
              {column.heading}
            </h2>
            <ul className="mt-3 text-[0.88rem] text-body">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p className="mt-8 border-t border-line pt-5 text-[0.85rem] text-muted">
        © {new Date().getFullYear()} Blyskode. All rights reserved.
      </p>
    </footer>
  )
}
