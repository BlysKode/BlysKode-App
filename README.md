# Blyskode website

Marketing website for Blyskode (https://blyskode.com), built with React, Vite,
Tailwind CSS and React Router, deployed on Vercel.

## Develop and build

```bash
npm install
npm run dev
npm run build
npm run check:dashes
```

`npm run build` prerenders every route to static HTML, then generates
`sitemap.xml` and `rss.xml` from the same route and post data. Never edit the
generated files by hand.

## SEO system

- `src/seo/pages.js` is the single source of truth for per page title,
  description, canonical, Open Graph, Twitter card and JSON-LD schema.
- Blog posts support `seoTitle` (short search title), `description` (keep at
  or under 160 characters), `updated` (drives dateModified and sitemap
  lastmod), `image` (per post share image, falls back to `/og.png`) and
  `faqs` (rendered on the page and emitted as FAQPage schema).
- `public/robots.txt` welcomes search and AI crawlers. `public/llms.txt`
  summarises the company for AI answer engines. Keep both current.
- Every page must have exactly one H1, unique title and description, and
  internal links to the service or hire page that sells the solution.
- No typographic dashes in copy. `npm run check:dashes` enforces it.

## Publishing a blog post

1. Add metadata at the top of `POSTS` in `src/data/posts.js`: slug, title,
   seoTitle, description, excerpt, date, updated, dateLabel, author, tags,
   readMins and faqs. Newest post first, it becomes the lead article.
2. Write the body in `src/content/<slug>.jsx`. Answer the main question in
   the first paragraph, use question shaped H2 headings, link to relevant
   service, hire and blog pages, end with a Blyskode call to action and a
   sources line. Never invent clients, metrics, prices or results.
3. Register the body in `BODIES` in `src/pages/BlogPost.jsx`.
4. Run `npm run build` and `npm run check:dashes`. The blog index, meta
   tags, BlogPosting and FAQ schema, sitemap and RSS feed update themselves.

## Daily SEO and blog agent

The Blyskode Website SEO and Blog Agent researches high ranking keywords,
competitor angles and IT market trends every day, follows the day's niche
brief, fixes the highest value SEO gap it finds, and publishes up to three
English blog posts aimed at buyer intent searches. It verifies the build,
pushes to `main`, checks the live pages and reports the links. It never
invents clients, testimonials, metrics or prices, and never repeats a topic
that already has a post.
