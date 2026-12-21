import { Link } from 'react-router-dom'

export default function Post() {
  return (
    <>
      <p>
        A production ready MVP is an AI built or quickly built app that real customers can sign up
        for, pay for and trust with their data. The demo already proved the idea. What stands
        between the demo and revenue is usually a short list of unglamorous work: authentication
        and roles enforced on the server, secrets moved out of the browser, billing that reacts
        correctly to payment events, backups you have actually restored, error tracking, and a
        repeatable way to deploy and roll back. Most prototypes need hardening, not a rewrite.
      </p>
      <p>
        Founders hit this wall when the second user joins, the first card is charged, or an
        investor asks who owns the code and the accounts. This checklist walks through what to fix
        first, what can wait until after launch, and how to hire help without paying for a rebuild
        you do not need.
      </p>

      <h2>Why does an AI built demo break with real users?</h2>
      <p>
        AI builders optimise for a working screen, not for hostile or even ordinary real world use.
        The common gaps are consistent: login exists but authorisation only hides buttons in the
        interface, API keys sit in front end code where anyone can read them, every user can see
        every record because data has no owner, payments succeed on the checkout page but the app
        never hears about refunds or failed renewals, and there is no staging environment, so
        every fix goes straight to production. None of these show up in a demo with one test
        account. All of them show up in the first week with paying customers.
      </p>

      <h2>What belongs on a production ready MVP checklist?</h2>
      <ul>
        <li>
          <strong>Ownership:</strong> your company owns the domain, code repository, hosting,
          database, payment account and analytics. Nothing critical lives in a personal or
          temporary account.
        </li>
        <li>
          <strong>Authentication:</strong> a proven auth provider or framework, email
          confirmation, password reset, session expiry and rate limited login attempts, all tested
          on the live domain.
        </li>
        <li>
          <strong>Authorisation and tenancy:</strong> every record belongs to a user or workspace,
          and the server checks ownership on every request. Test with two accounts and confirm
          neither can read or change the other account data.
        </li>
        <li>
          <strong>Secrets:</strong> no secret keys in the browser bundle or the repository, old
          exposed keys rotated, and separate keys for staging and production.
        </li>
        <li>
          <strong>Billing:</strong> plans, trials, upgrades, downgrades, cancellation, failed
          payment handling and invoices, driven by verified payment webhooks rather than what the
          checkout page returned.
        </li>
        <li>
          <strong>Admin basics:</strong> a simple admin view to find a customer, see their plan,
          resend an invite, issue a refund and suspend an account without touching the database
          by hand.
        </li>
        <li>
          <strong>Backups and rollback:</strong> automated database backups, one tested restore,
          and a deployment process that can roll back a bad release in minutes.
        </li>
        <li>
          <strong>Observability:</strong> error tracking, uptime checks and logs that alert a real
          person, so you hear about failures before customers do.
        </li>
        <li>
          <strong>Tests on money paths:</strong> automated tests for sign up, login, the core
          workflow and billing, so the next change does not silently break revenue.
        </li>
      </ul>

      <h2>What should you fix first, and what can wait?</h2>
      <p>
        Fix anything that protects customer data or is expensive to retrofit: data ownership,
        authorisation, secrets, billing state and backups. These get harder and riskier after
        real customers arrive, because you are changing the foundations under live data. Freeze
        new features while you do this pass. Every new prompt or feature changes code you are
        trying to stabilise, and scope creep is how launch dates keep moving.
      </p>
      <p>
        What can usually wait: elaborate design systems, advanced analytics, multi region
        deployment, complex permission matrices and scale work for traffic you do not have yet.
        Right sizing matters. A small team does not need enterprise infrastructure to serve its
        first hundred customers, and paying for it early burns runway that should go into the
        product. Our guide to the{' '}
        <Link to="/blog/cost-to-build-a-saas-mvp">cost to build a SaaS MVP</Link> explains how
        scope choices like these drive quotes.
      </p>

      <h2>How do you know if you need a rewrite or just hardening?</h2>
      <p>
        Ask three questions. Can a developer who did not build it run the app locally from the
        README? Is the data model understandable, with clear owners for each record? Can you
        deploy a small fix safely and roll it back? If the answers are mostly yes, you need a
        hardening sprint: audit, security pass, billing completion, tests and deployment setup.
        A rewrite is justified when the core workflow itself is wrong, the data model cannot
        represent your customers, or every change breaks two other features because there is no
        structure left to build on. Even then, keep what the prototype proved: the workflow, the
        screens and the customer language.
      </p>

      <h2>How should founders hire help to finish an MVP?</h2>
      <p>
        Send the repository, the live URL, the core user journeys and the known gaps, and ask for
        a scoped plan against a checklist like this one rather than an open ended hourly
        estimate. Quotes differ wildly when scope is undefined, so a written scope with weekly
        demos protects you. Confirm you keep 100 percent code ownership, that work happens in
        your accounts, and that deployment, backups and handover notes are part of done, not
        extras. Our{' '}
        <Link to="/services/mvp-development">MVP development service</Link> and{' '}
        <Link to="/services/saas-development">SaaS development service</Link> cover both new
        builds and finishing work on existing prototypes.
      </p>

      <h2>How Blyskode helps founders ship a production ready MVP</h2>
      <p>
        Blyskode runs a production hardening approach for founders: one core workflow, auth,
        billing, admin and deployment basics, shipped weekly with weekly demos, a scoped estimate
        in one business day and 100 percent code ownership. Because the same team covers product
        engineering and <Link to="/services/cloud-devops">cloud and DevOps</Link>, you do not
        hire three vendors to go from demo to a chargeable, reliable product. Email{' '}
        <a href="mailto:info@blyskode.com">info@blyskode.com</a> or{' '}
        <Link to="/contact">tell us where your demo is stuck</Link> and we will map the shortest
        path to launch. If releases are the bottleneck, read our guide to{' '}
        <Link to="/blog/fractional-devops-for-saas-startups">
          fractional DevOps for SaaS startups
        </Link>
        .
      </p>
      <p>
        <strong>Sources:</strong> December 2026 production readiness and vibe coding to production
        checklists, SaaS MVP cost guides and founder research, reviewed December 2026. Vendor
        figures are research context, not Blyskode results.
      </p>
    </>
  )
}
