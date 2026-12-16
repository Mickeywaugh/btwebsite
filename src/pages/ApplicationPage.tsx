import { Link, useParams } from 'react-router'
import PageShell from '@/components/PageShell'
import { Breadcrumb } from '@/components/PageHero'
import { ProductCard } from '@/components/cards'
import { APPLICATIONS } from '@/data/applications'
import { PRODUCTS } from '@/data/products'
import NotFound from './NotFound'

export default function ApplicationPage() {
  const { slug } = useParams()
  const app = APPLICATIONS.find((a) => a.slug === slug)
  if (!app) return <NotFound />

  const products = app.products
    .map((ref) => PRODUCTS.find((p) => p.slug === ref.slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-night pt-16">
        <img src={app.img} alt={app.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--night))]/95 via-[hsl(var(--night))]/85 to-[hsl(var(--night))]/55"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Applications', to: '/applications/' }, { label: app.name }]}
          />
          <p className="reveal mt-10 font-mono-data text-xs tracking-[0.22em] text-[#7ea0ff] uppercase">Application</p>
          <h1 className="reveal font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
            {app.name}
          </h1>
          <p className="reveal font-display mt-3 max-w-2xl text-xl text-[#7ea0ff] sm:text-2xl">{app.headline}</p>
        </div>
      </section>

      {/* Problem / solution */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="reveal rounded-md border border-line bg-white p-6 sm:p-8">
              <h2 className="font-mono-data text-xs tracking-[0.22em] text-ink-faint uppercase">The challenge</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink">{app.problem}</p>
            </div>
            <div className="reveal rounded-md border border-line bg-white p-6 sm:p-8">
              <h2 className="font-mono-data text-xs tracking-[0.22em] text-signal uppercase">The Boingtech answer</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink">{app.solution}</p>
            </div>
          </div>

          {app.figure && (
            <figure className="reveal relative mt-12 overflow-hidden rounded-md border border-line">
              <img src={app.figure.img} alt={app.figure.alt} loading="lazy" className="h-72 w-full object-cover sm:h-96" />
              <figcaption className="absolute bottom-3 left-3 rounded-sm bg-night/85 px-3 py-1.5 font-mono-data text-[11px] tracking-[0.14em] text-white uppercase">
                {app.figure.caption}
              </figcaption>
            </figure>
          )}

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">What programs get</h2>
              <ul className="reveal mt-5 divide-y divide-[hsl(var(--line))] border-y border-line">
                {app.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 py-3 text-sm text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="reveal mt-8">
                <Link
                  to="/contact/"
                  className="inline-block rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
                >
                  Discuss your {app.name.toLowerCase()} program
                </Link>
              </div>
            </div>
            <div className="lg:col-span-3">
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">
                Products for {app.name.toLowerCase()}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {products.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
