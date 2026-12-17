import { Link } from 'react-router-dom'
import Brand from './Brand'

const PRACTICES = [
  { label: 'Product Engineering', to: '/services/product-engineering' },
  { label: 'AI and Automation', to: '/services/ai-automation' },
  { label: 'Cloud and DevOps', to: '/services/cloud-devops' },
]

// Kept on every page so the sections that left the top bar are still one
// click away, for readers and for crawlers.
const MORE = [
  { label: 'All services', to: '/services' },
  { label: 'Hire developers', to: '/hire-developers' },
  { label: 'WooCommerce development', to: '/woocommerce-development' },
  { label: 'Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

const LINK = 'inline-block py-1.5 transition-colors hover:text-signal'

export default function Footer() {
  return (
    <footer className="shell pt-6 pb-24 sm:pt-8 sm:pb-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Brand />
          <p className="mt-4 text-[0.92rem] text-muted">
            Custom software, shipped weekly. Brooklyn, New York.
          </p>
        </div>

        <div className="space-y-2 text-[0.92rem] md:text-right">
          <ul className="flex flex-wrap gap-x-5 text-ink-soft md:justify-end">
            <li>
              <a href="mailto:info@blyskode.com" className={LINK}>
                info@blyskode.com
              </a>
            </li>
            <li>
              <a href="https://blyskode.com" className={LINK}>
                blyskode.com
              </a>
            </li>
            <li>
              <a href="tel:+13473667437" className={LINK}>
                +1 (347) 366 7437
              </a>
            </li>
          </ul>
          <ul className="flex flex-wrap gap-x-5 text-[#7dd3fc] md:justify-end">
            {PRACTICES.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 text-[0.85rem] text-muted lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5">
            {MORE.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={LINK}>
                  {link.label}
                </Link>
              </li>
            ))}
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
        </nav>
        <p>© {new Date().getFullYear()} Blyskode. All rights reserved.</p>
      </div>
    </footer>
  )
}
