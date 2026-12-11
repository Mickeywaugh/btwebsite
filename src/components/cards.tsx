import { Link } from 'react-router'
import type { Product } from '@/data/products'
import type { Application } from '@/data/applications'

const arrow = (
  <svg
    viewBox="0 0 16 16"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}/`}
      className="reveal group flex flex-col overflow-hidden rounded-md border border-line bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <img
          src={product.img}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-sm bg-night/85 px-2.5 py-1 font-mono-data text-[10px] tracking-[0.14em] text-white uppercase">
          {product.freq}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold tracking-tight">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{product.cardDesc}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal group-hover:text-signal-strong">
          View product
          {arrow}
        </span>
      </div>
    </Link>
  )
}

export function ApplicationCard({ application }: { application: Application }) {
  return (
    <Link
      to={`/applications/${application.slug}/`}
      className="reveal group relative block overflow-hidden rounded-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={application.img}
        alt={application.alt}
        loading="lazy"
        className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--night))]/90 via-[hsl(var(--night))]/35 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-xl font-semibold tracking-tight text-white">{application.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-white/80">{application.cardDesc}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 group-hover:text-white">
          Explore the application
          {arrow}
        </span>
      </div>
    </Link>
  )
}
