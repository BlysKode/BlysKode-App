import { Link } from 'react-router-dom'
import Brand from './Brand'
import { HIRE_LIST } from '../data/hire'

// Every service and hire page is linked from here, so each one is reachable
// from every page for readers and for crawlers.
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

const LINK = 'inline-block py-1.5 transition-colors hover:text-ink'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-paper-soft sm:mt-20">
      <div className="shell pt-12 pb-24 sm:pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1fr_0.7fr]">
          <div className="col-span-2 lg:col-span-1">
            <Brand registered />
            <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-muted">
              Custom software, AI and cloud for growing businesses. Weekly demos and full code ownership for
              you. Brooklyn, New York, working worldwide.
            </p>
            <ul className="mt-4 text-[15px] text-ink-soft">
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
              <h2 className="mono-label">{column.heading}</h2>
              <ul className="mt-3 text-[15px] text-muted">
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

        <div aria-hidden="true" className="mt-14 text-center text-[18vw] font-semibold leading-none tracking-[-0.07em] text-signal/20 xl:text-[230px]">
          Blyskode
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Blyskode. All rights reserved.</p>
          <p>Custom software, AI and cloud engineering</p>
        </div>
      </div>
    </footer>
  )
}
