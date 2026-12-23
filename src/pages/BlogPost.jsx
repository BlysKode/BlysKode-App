import { Suspense } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import PageCTA from '../components/PageCTA'
import { POSTS, POST_BY_SLUG } from '../data/posts'

export default function BlogPost({ articles }) {
  const { slug } = useParams()
  const post = POST_BY_SLUG[slug]
  const Body = articles[`./content/${slug}.jsx`]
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
            <Suspense key={slug} fallback={<p role="status">Loading article…</p>}>
              <Body />
            </Suspense>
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
