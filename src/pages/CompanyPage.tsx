import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { TimelineBody } from '@/sections/Timeline'

const FACTS = [
  { v: '2009', k: 'founded in Shanghai' },
  { v: '~380', k: 'people worldwide' },
  { v: '10,000 m²', k: 'Shanghai headquarters plant' },
  { v: '30+', k: 'countries served' },
]

export default function CompanyPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Company' }]}
        kicker="Company"
        title="Seventeen years of tag-making, one scale-up at a time"
        intro="Boingtech (Shanghai Boing Information Technology Co., Ltd.) supplies high-volume RFID products to companies in more than 30 countries — and is still run with the urgency of the startup it was in 2009."
        img="/img/company-rd.jpg"
        alt="Antenna design work on a round HF inlay at Boingtech R&D"
      />

      <section className="border-b border-line bg-night-raise">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-[hsl(var(--line-dark))] px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {FACTS.map((f) => (
            <div key={f.k} className="reveal px-2 py-7 lg:px-8">
              <dd className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{f.v}</dd>
              <dt className="mt-1 text-sm text-white/60">{f.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Milestones</h2>
          <div className="mt-8">
            <TimelineBody />
          </div>
          <div className="reveal mt-14 max-w-2xl">
            <p className="text-base leading-relaxed text-ink-soft">
              The same discipline that took Boingtech from a Shanghai startup to a two-plant global
              supplier drives what comes next: paper antennas, more automation, and{' '}
              <Link to="/quality/" className="font-semibold text-signal underline underline-offset-4 hover:text-signal-strong">
                a quality system audited to international standards
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
