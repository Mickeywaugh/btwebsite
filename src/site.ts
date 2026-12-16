/** Central route registry — single source of truth for nav, sitemap and prerender. */
import { PRODUCTS } from './data/products'
import { APPLICATIONS } from './data/applications'
import { FAQ } from './data/content'

export interface RouteMeta {
  path: string
  title: string
  description: string
  jsonld?: Record<string, unknown>
}

export const SITE = {
  name: 'Boingtech',
  domain: 'https://www.boingtech.com',
  tagline: 'RFID Inlays, Labels & Tags',
}

const MANUFACTURER = 'Shanghai Boing Information Technology Co., Ltd.'

const TOP_LEVEL: RouteMeta[] = [
  { path: '/', title: 'Boingtech — RFID Inlays, Labels & Tags', description: 'Boingtech is a vertically integrated RFID tag manufacturer — HF & UHF inlays, labels, care labels, hangtags and cards. 3 billion tags a year from Shanghai and Malaysia.' },
  { path: '/products/', title: 'RFID Products — UHF & HF Inlays, Labels, Care Labels, Hangtags | Boingtech', description: 'Explore Boingtech RFID products: UHF and HF dry & wet inlays, RFID labels and tickets, washable care labels, hangtags, EAS and special tags, RFID cards.' },
  { path: '/stock/', title: 'Label Stock Available for Short Delivery | Boingtech', description: 'Live availability of finished Boingtech RFID labels: filter by chipset family, technology and size, with product datasheets and quantities combined across production batches.' },
  { path: '/applications/', title: 'RFID Applications — Retail, Logistics, Library, Luxury, FMCG | Boingtech', description: 'Boingtech RFID tags at work: retail & apparel, logistics & supply chain, library & media, luxury & jewelry, FMCG & food, beauty & cosmetics, ticketing & access.' },
  { path: '/manufacturing/', title: 'Manufacturing — Shanghai & Malaysia Plants | Boingtech', description: 'Two Boingtech plants, 3 billion tags a year: antenna processing, inlay manufacture, lamination and converting in-house in Shanghai and Malaysia.' },
  { path: '/quality/', title: 'Quality & Certifications — ISO 9001, RAIN RFID, FSC | Boingtech', description: 'Boingtech quality system and certifications: ISO 9001, ISO 14001, RAIN RFID and GS1 membership, SMETA 4-pillar, FSC chain of custody.' },
  { path: '/company/', title: 'About Boingtech — RFID Manufacturer since 2009', description: 'Boingtech (Shanghai Boing Information Technology) has manufactured RFID inlays, labels and tags since 2009 — 380 people, 2 plants, 30+ countries.' },
  { path: '/newsroom/', title: 'Newsroom | Boingtech', description: 'Boingtech news: capacity expansions, certifications, events and product launches from the RFID tag manufacturer.' },
  {
    path: '/faq/',
    title: 'RFID FAQ — HF vs UHF, Inlays, Chips, Ordering | Boingtech',
    description: 'Answers to frequent RFID questions: HF vs UHF, dry vs wet inlay, chip selection, read range, samples, lead times and encoding services at Boingtech.',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  },
  { path: '/contact/', title: 'Contact — Samples, Datasheets, Quotations | Boingtech', description: 'Contact Boingtech for RFID samples, datasheets and quotations. Offices and sales contacts in China, Japan, USA and global sales.' },
]

const PRODUCT_TITLES: Record<string, string> = {
  'uhf-dry-inlay': 'UHF Dry Inlay — RAIN RFID Inlays for Converters | Boingtech',
  'uhf-wet-inlay': 'UHF Wet Inlay — Adhesive RFID Inlays at Scale | Boingtech',
  'hf-nfc-inlay': 'HF & NFC Inlay — ISO 14443, ISO 15693, NFC Forum | Boingtech',
  'rfid-label-ticket': 'RFID Labels & Tickets — Printed, Encoded, Verified | Boingtech',
  'rfid-care-label': 'RFID Care Label — Washable UHF Garment Labels | Boingtech',
  'rfid-hangtag': 'RFID Hangtag — Brand-Ready Apparel Tags, FSC Option | Boingtech',
  'special-eas-tags': 'Special & EAS Tags — On-Metal, Tamper-Evident, Dual-Tech | Boingtech',
  'rfid-card': 'RFID Cards & Card Inlays — HF, UHF, Dual Frequency | Boingtech',
}

const APPLICATION_TITLES: Record<string, string> = {
  'retail-apparel': 'RFID for Retail & Apparel — Hangtags, Care Labels | Boingtech',
  logistics: 'RFID for Logistics & Supply Chain — Carton to Pallet | Boingtech',
  library: 'RFID for Libraries — ISO 15693 Labels, Self-Checkout | Boingtech',
  'luxury-jewelry': 'RFID & NFC for Luxury & Jewelry — Authentication | Boingtech',
  fmcg: 'RFID for FMCG & Food — Smart Labels, Microwave-Safe | Boingtech',
  'beauty-cosmetics': 'RFID & NFC for Beauty & Cosmetics — Tamper-Evident | Boingtech',
  'ticketing-access': 'RFID Ticketing & Access — Tickets, Cards, Credentials | Boingtech',
}

const productRoutes: RouteMeta[] = PRODUCTS.map((p) => ({
  path: `/products/${p.slug}/`,
  title: PRODUCT_TITLES[p.slug] ?? `${p.name} | Boingtech`,
  description: p.cardDesc,
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.cardDesc,
    image: `${SITE.domain}${p.img}`,
    url: `${SITE.domain}/products/${p.slug}/`,
    brand: { '@type': 'Brand', name: SITE.name },
    manufacturer: { '@type': 'Organization', name: MANUFACTURER },
  },
}))

const applicationRoutes: RouteMeta[] = APPLICATIONS.map((a) => ({
  path: `/applications/${a.slug}/`,
  title: APPLICATION_TITLES[a.slug] ?? `${a.name} RFID | Boingtech`,
  description: a.cardDesc,
}))

export const ROUTES: RouteMeta[] = [
  TOP_LEVEL[0], // home
  TOP_LEVEL[1], // products hub
  ...productRoutes,
  TOP_LEVEL[2], // stock
  TOP_LEVEL[3], // applications hub
  ...applicationRoutes,
  ...TOP_LEVEL.slice(4), // manufacturing, quality, company, newsroom, faq, contact
]
