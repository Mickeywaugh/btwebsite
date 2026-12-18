/**
 * Post-build SSG: renders every route to static HTML so crawlers and LLMs
 * receive full content without executing JavaScript.
 * Run after: vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)
const { render, ROUTES, SITE } = ssr

const template = readFileSync(join(dist, 'index.html'), 'utf8')

const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Boingtech — Shanghai Boing Information Technology Co., Ltd.',
  url: SITE.domain,
  logo: `${SITE.domain}/img/btlogo.svg`,
  foundingDate: '2009',
  numberOfEmployees: 380,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No.166 Xuanchun Road, Sanzao Industrial Park',
    addressLocality: 'Shanghai',
    postalCode: '201399',
    addressCountry: 'CN',
  },
  contactPoint: [{ '@type': 'ContactPoint', email: 'tracy.zhang@boingtech.com', contactType: 'sales' }],
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

for (const route of ROUTES) {
  const html = render(route.path)
  const head = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${SITE.domain}${route.path}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${SITE.domain}${route.path}" />`,
    `<script type="application/ld+json">${JSON.stringify(ORG_JSONLD)}</script>`,
    route.jsonld ? `<script type="application/ld+json">${JSON.stringify(route.jsonld)}</script>` : null,
  ]
    .filter(Boolean)
    .join('\n    ')

  const out = template
    .replace('<!--app-head-->', head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root">${html}</div>`)

  const dir = route.path === '/' ? dist : join(dist, route.path.replace(/^\/|\/$/g, ''))
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), out)
  console.log('prerendered', route.path)
}

// sitemap.xml from the same route registry
const today = new Date().toISOString().slice(0, 10)
const urls = ROUTES.map(
  (r) =>
    `  <url>\n    <loc>${SITE.domain}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
).join('\n')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)

console.log('SSG done:', ROUTES.length, 'pages + sitemap.xml')
