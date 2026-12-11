import { Link } from 'react-router'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/cards'

export default function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">01 — Products</p>
            <h2 className="reveal font-display mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Every layer of the tag, made under our own roof
            </h2>
          </div>
          <div className="max-w-sm lg:text-right">
            <p className="reveal text-base text-ink-soft">
              Antenna processing, inlay assembly, lamination and converting are all in-house — ready-made
              references or fully tailored constructions, at volume.
            </p>
            <Link
              to="/products/"
              className="reveal mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-signal hover:text-signal-strong"
            >
              Browse all product pages
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
