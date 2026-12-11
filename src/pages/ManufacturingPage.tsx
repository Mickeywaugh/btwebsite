import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { ManufacturingBody } from '@/sections/Manufacturing'

export default function ManufacturingPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Manufacturing' }]}
        kicker="Manufacturing"
        title="Two plants. One promise: 3 billion tags a year."
        intro="Vertical integration is our quality system: every critical step — antenna, inlay, lamination, converting — happens inside Boingtech, not at a subcontractor. Shanghai runs the headquarters plant; Malaysia delivers dual-origin resilience."
        img="/img/m-line.jpg"
        alt="Chip bonding line on the Boingtech production floor"
      />
      <section className="bg-night text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ManufacturingBody />
        </div>
      </section>
    </PageShell>
  )
}
