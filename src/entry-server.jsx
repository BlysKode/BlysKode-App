import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'

// The static build needs the complete text of each post before renderToString.
const articles = import.meta.glob('./content/*.jsx', { eager: true, import: 'default' })

// Called per-route by scripts/prerender.mjs at build time.
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App articles={articles} />
    </StaticRouter>,
  )
}
