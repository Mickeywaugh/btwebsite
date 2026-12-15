import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { ProductCard } from '@/components/cards'
import { PRODUCTS } from '@/data/products'

export default function ProductsHub() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        kicker="Products"
        title="Every layer of the tag, made under our own roof"
        intro="Antenna processing, inlay assembly, lamination and converting are all in-house — ready-made references or fully tailored constructions, at volume. Eight product families cover HF and UHF programs."
        img="/img/p-uhf-dry.jpg"
        alt="UHF inlays on the Boingtech converting line"
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="reveal mt-14 flex flex-col items-start gap-5 rounded-md border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight">Not sure which construction fits?</h2>
              <p className="mt-1 text-sm text-ink-soft">
                Tell us the surface, the read range and the volume — our engineers propose a reference and ship samples.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact/"
                className="rounded-sm bg-signal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
              >
                Ask an engineer
              </Link>
              <Link
                to="/stock/"
                className="rounded-sm border border-line px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-signal hover:text-signal"
              >
                References in stock
              </Link>
              <Link
                to="/faq/"
                className="rounded-sm border border-line px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:border-signal hover:text-signal"
              >
                Read the FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
