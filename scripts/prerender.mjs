import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve, dirname, relative, sep } from 'node:path'

const root = resolve(fileURLToPath(import.meta.url), '../..')

// Dynamic import() needs a file:// URL, not a bare path. On Windows a bare
// absolute path starts with a drive letter, which Node reads as a URL scheme
// and rejects, so the conversion is required rather than cosmetic.
const importLocal = (path) => import(pathToFileURL(resolve(root, path)).href)

const { render } = await importLocal('dist-ssr/entry-server.js')
const { ROUTES, SITE, buildHead, buildNotFoundHead } = await importLocal('src/seo/pages.js')

const template = readFileSync(resolve(root, 'dist/index.html'), 'utf-8')
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the head/html placeholders')
}

for (const path of ROUTES) {
  const appHtml = render(path)
  const head = buildHead(path)
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', appHtml)

  const outFile =
    path === '/'
      ? resolve(root, 'dist/index.html')
      : resolve(root, `dist${path}/index.html`)
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, page)
  const shown = relative(root, outFile).split(sep).join('/')
  console.log(`Prerendered ${path} -> ${shown} (${appHtml.length} bytes)`)
}

// 404 page: render an unmatched location so it hydrates cleanly, and
// write to dist/404.html (Vercel serves this with a 404 status).
const notFoundHtml = render('/__not_found__')
const notFoundPage = template
  .replace('<!--app-head-->', buildNotFoundHead())
  .replace('<!--app-html-->', notFoundHtml)
writeFileSync(resolve(root, 'dist/404.html'), notFoundPage)
console.log('Prerendered 404 -> dist/404.html')

// Generate sitemap.xml from the actual routes so it never drifts.
const priority = (p) => (p === '/' ? '1.0' : p === '/services' ? '0.9' : p.startsWith('/services/') || p === '/blog' ? '0.8' : '0.7')
const freq = (p) => (p === '/' || p === '/blog' ? 'weekly' : 'monthly')
// <lastmod> gives Google a freshness signal so it re-crawls after a redeploy.
// Blog posts use their real publish date; everything else uses the build date
// (the whole site is rebuilt and redeployed together).
const { POST_BY_SLUG } = await importLocal('src/data/posts.js')
const BUILD_DATE = new Date().toISOString().slice(0, 10)
const lastmodFor = (p) => {
  if (p.startsWith('/blog/')) {
    const post = POST_BY_SLUG[p.replace('/blog/', '')]
    if (post?.date) return post.updated || post.date
  }
  return BUILD_DATE
}
const urls = ROUTES.map(
  (p) =>
    `  <url>\n    <loc>${SITE}${p === '/' ? '/' : p}</loc>\n    <lastmod>${lastmodFor(p)}</lastmod>\n    <changefreq>${freq(p)}</changefreq>\n    <priority>${priority(p)}</priority>\n  </url>`,
).join('\n')
writeFileSync(
  resolve(root, 'dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log(`Generated sitemap.xml with ${ROUTES.length} URLs`)

// RSS feed for the blog, generated from the same post metadata.
const { POSTS } = await importLocal('src/data/posts.js')
const xmlEsc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const rssItems = POSTS.map((post) => {
  const link = `${SITE}/blog/${post.slug}`
  const pubDate = new Date(`${post.date}T09:00:00Z`).toUTCString()
  return [
    '  <item>',
    `    <title>${xmlEsc(post.title)}</title>`,
    `    <link>${link}</link>`,
    `    <guid isPermaLink="true">${link}</guid>`,
    `    <pubDate>${pubDate}</pubDate>`,
    `    <description>${xmlEsc(post.excerpt)}</description>`,
    ...post.tags.map((t) => `    <category>${xmlEsc(t)}</category>`),
    '  </item>',
  ].join('\n')
}).join('\n')
writeFileSync(
  resolve(root, 'dist/rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n  <title>Blyskode Blog</title>\n  <link>${SITE}/blog</link>\n  <description>Software, AI and cloud development guides from the Blyskode team.</description>\n  <language>en-us</language>\n${rssItems}\n</channel></rss>\n`,
)
console.log(`Generated rss.xml with ${POSTS.length} posts`)


// Clean up the SSR build output
const { rmSync } = await import('node:fs')
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
