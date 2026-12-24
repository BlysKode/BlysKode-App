import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import PageCTA from '../components/PageCTA'
import { POSTS, POST_BY_SLUG } from '../data/posts'
import AiAutomation from '../content/ai-automation-for-small-business.jsx'
import AppCost from '../content/cost-to-build-a-mobile-app.jsx'
import CloudCosts from '../content/reduce-cloud-costs.jsx'
import FullStack from '../content/what-is-full-stack-development.jsx'
import RnVsFlutter from '../content/react-native-vs-flutter.jsx'
import StaffAug from '../content/staff-augmentation-vs-outsourcing.jsx'
import HireCompany from '../content/how-to-hire-a-software-development-company.jsx'
import SaasMvpCost from '../content/cost-to-build-a-saas-mvp.jsx'
import OffshoreVsUs from '../content/offshore-vs-us-software-development.jsx'
import WebsiteCost from '../content/how-much-does-a-website-cost.jsx'
import HireMobileDevs from '../content/how-to-hire-mobile-app-developers.jsx'
import HireWpDevs from '../content/how-to-hire-wordpress-developers.jsx'
import AiReceptionist from '../content/ai-receptionist-for-home-service-companies.jsx'
import DentalReminders from '../content/dental-appointment-reminder-automation.jsx'
import AiSearch from '../content/ai-search-optimization-geo-aeo.jsx'
import DentalAiReceptionist from '../content/ai-receptionist-for-dental-practices.jsx'
import MedSpaBooking from '../content/med-spa-booking-automation.jsx'
import HvacAfterHours from '../content/hvac-after-hours-answering-service.jsx'
import ProductionReadyMvp from '../content/production-ready-mvp-checklist.jsx'
import FractionalDevops from '../content/fractional-devops-for-saas-startups.jsx'
import ShopifyAutomation from '../content/shopify-automation-support-returns.jsx'
import RealEstateSpeed from '../content/real-estate-speed-to-lead-automation.jsx'
import TenantMaintenance from '../content/tenant-maintenance-portal-automation.jsx'
import LawIntake from '../content/ai-intake-for-law-firms.jsx'
import JanuaryReturns from '../content/january-returns-shopify-automation.jsx'
import RefundStatus from '../content/refund-status-automation-shopify.jsx'
import AccountingDocs from '../content/accounting-document-collection-automation.jsx'
import CartRecovery from '../content/shopify-abandoned-cart-recovery-automation.jsx'
import ProductQuestions from '../content/shopify-product-question-automation.jsx'
import AccountingOnboarding from '../content/accounting-client-onboarding-automation.jsx'
import SubscriptionSave from '../content/shopify-subscription-save-flow-automation.jsx'
import ReviewCollection from '../content/shopify-review-collection-automation.jsx'
import AccountingDeadlines from '../content/accounting-deadline-reminder-automation.jsx'

const BODIES = {
  'shopify-subscription-save-flow-automation': SubscriptionSave,
  'shopify-review-collection-automation': ReviewCollection,
  'accounting-deadline-reminder-automation': AccountingDeadlines,
  'shopify-abandoned-cart-recovery-automation': CartRecovery,
  'shopify-product-question-automation': ProductQuestions,
  'accounting-client-onboarding-automation': AccountingOnboarding,
  'january-returns-shopify-automation': JanuaryReturns,
  'refund-status-automation-shopify': RefundStatus,
  'accounting-document-collection-automation': AccountingDocs,
  'real-estate-speed-to-lead-automation': RealEstateSpeed,
  'tenant-maintenance-portal-automation': TenantMaintenance,
  'ai-intake-for-law-firms': LawIntake,
  'production-ready-mvp-checklist': ProductionReadyMvp,
  'fractional-devops-for-saas-startups': FractionalDevops,
  'shopify-automation-support-returns': ShopifyAutomation,
  'ai-receptionist-for-dental-practices': DentalAiReceptionist,
  'med-spa-booking-automation': MedSpaBooking,
  'hvac-after-hours-answering-service': HvacAfterHours,
  'ai-receptionist-for-home-service-companies': AiReceptionist,
  'dental-appointment-reminder-automation': DentalReminders,
  'ai-search-optimization-geo-aeo': AiSearch,
  'how-to-hire-wordpress-developers': HireWpDevs,
  'how-to-hire-mobile-app-developers': HireMobileDevs,
  'how-much-does-a-website-cost': WebsiteCost,
  'ai-automation-for-small-business': AiAutomation,
  'cost-to-build-a-mobile-app': AppCost,
  'reduce-cloud-costs': CloudCosts,
  'what-is-full-stack-development': FullStack,
  'react-native-vs-flutter': RnVsFlutter,
  'staff-augmentation-vs-outsourcing': StaffAug,
  'how-to-hire-a-software-development-company': HireCompany,
  'cost-to-build-a-saas-mvp': SaasMvpCost,
  'offshore-vs-us-software-development': OffshoreVsUs,
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = POST_BY_SLUG[slug]
  const Body = BODIES[slug]
  if (!post || !Body) return <Navigate to="/blog" replace />

  const more = POSTS.filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ post: p }) => p)

  return (
    <>
      <article>
        <header className="page-head border-b border-line">
          <div className="mx-auto w-full max-w-[720px] px-5 sm:px-7">
            <Breadcrumbs
              trail={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-line bg-paper-soft px-2 py-0.5 font-mono text-[0.7rem] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-[1.9rem] leading-[1.14] tracking-[-0.03em] sm:mt-5 sm:text-[2.6rem]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[1.06rem] leading-[1.65] text-body">
              {post.excerpt}
            </p>
            <p className="mt-7 font-mono text-[0.78rem] text-muted">
              {post.author} · {post.dateLabel} · {post.readMins} min read
              {post.updated && post.updated !== post.date
                ? ` · Updated ${post.updated}`
                : ''}
            </p>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[720px] px-5 py-14 sm:px-7 lg:py-20">
          <div className="article-prose">
            <Body />
          </div>

          {post.faqs?.length > 0 && (
            <section className="article-prose mt-14 border-t border-line pt-10">
              <h2>Frequently asked questions</h2>
              {post.faqs.map(([q, a]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </section>
          )}

          <div className="mt-14 flex items-center justify-between border-t border-line pt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-body transition-colors hover:text-signal"
            >
              <ArrowLeft size={15} />
              All articles
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-[0.9rem] font-semibold text-signal"
            >
              Work with us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-y border-line bg-paper-soft py-16">
          <div className="shell">
            <h2 className="text-[1.3rem]">Keep reading</h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group flex h-full flex-col bg-paper-soft p-6 transition-colors hover:bg-paper-mute"
                  >
                    <h3 className="text-[1rem] leading-snug group-hover:text-signal">{p.title}</h3>
                    <p className="mt-auto pt-5 font-mono text-[0.73rem] text-muted">
                      {p.readMins} min read
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="pt-20">
        <PageCTA />
      </div>
    </>
  )
}
