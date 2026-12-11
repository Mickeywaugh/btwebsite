import { Link, useParams } from 'react-router'
import PageShell from '@/components/PageShell'
import { Breadcrumb } from '@/components/PageHero'
import { ProductCard } from '@/components/cards'
import { PRODUCTS } from '@/data/products'
import NotFound from './NotFound'

export default function ProductPage() {
  const { slug } = useParams()
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return <NotFound />

  const others = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-night pt-16">
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products/' }, { label: product.name }]} />
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="reveal flex flex-wrap items-center gap-3">
                <span className="rounded-sm bg-signal px-2.5 py-1 font-mono-data text-[11px] tracking-[0.14em] text-white uppercase">
                  {product.freq}
                </span>
                <span className="font-mono-data text-[11px] tracking-[0.14em] text-white/60 uppercase">{product.freqLabel}</span>
              </p>
              <h1 className="reveal font-display mt-5 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="reveal font-display mt-3 text-xl text-[#7ea0ff] sm:text-2xl">{product.headline}</p>
              <p className="reveal mt-5 text-base leading-relaxed text-white/80">{product.intro}</p>
              <div className="reveal mt-8 flex flex-wrap gap-3">
                <Link
                  to="/contact/"
                  className="rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
                >
                  Request samples & datasheet
                </Link>
                <Link
                  to="/products/"
                  className="rounded-sm border border-white/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  All products
                </Link>
              </div>
            </div>
            <figure className="reveal overflow-hidden rounded-md border border-line-dark">
              <img src={product.img} alt={product.alt} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="bg-night-raise px-4 py-2.5 font-mono-data text-[11px] tracking-[0.14em] text-white/50 uppercase">
                {product.alt}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Specs + features */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Specifications</h2>
              <dl className="reveal mt-5 divide-y divide-[hsl(var(--line))] border-y border-line">
                {product.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono-data text-xs tracking-[0.14em] text-ink-faint uppercase">{s.label}</dt>
                    <dd className="text-base text-ink sm:col-span-2">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="reveal mt-4 text-sm text-ink-faint">
                Full datasheets and qualification reports are shared on request — contact sales.
              </p>
            </div>
            <div className="lg:col-span-2">
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Why Boingtech</h2>
              <ul className="reveal mt-5 divide-y divide-[hsl(var(--line))] border-y border-line">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 py-3 text-sm text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <h2 className="reveal mt-10 font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Used in</h2>
              <ul className="reveal mt-4 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/applications/${a.slug}/`}
                      className="inline-block rounded-sm border border-line bg-white px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-signal hover:text-signal"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product FAQ */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="reveal font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Questions about {product.name.toLowerCase()}s
          </h2>
          <div className="mt-6">
            {product.faq.map((f) => (
              <details key={f.q} className="reveal group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold tracking-tight hover:text-signal">
                  {f.q}
                  <svg
                    viewBox="0 0 16 16"
                    className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </summary>
                <p className="pb-5 text-base leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* More products */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="reveal flex items-end justify-between gap-6">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">More from the range</h2>
            <Link to="/products/" className="shrink-0 text-sm font-semibold text-signal hover:text-signal-strong">
              All products →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
