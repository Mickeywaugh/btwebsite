import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { ApplicationCard } from '@/components/cards'
import { APPLICATIONS } from '@/data/applications'

export default function ApplicationsHub() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Applications' }]}
        kicker="Applications"
        title="Where Boingtech tags go to work"
        intro="Six verticals, one constant: a tag that reads every time, at the volumes your program needs. Each application page shows the products, constructions and services behind the program."
        img="/img/a-retail.jpg"
        alt="Garments on hangers with a Boingtech RFID hangtag"
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map((a) => (
              <ApplicationCard key={a.slug} application={a} />
            ))}
          </div>
          <p className="reveal mt-12 max-w-2xl text-base text-ink-soft">
            Your industry is not listed? Boingtech tags run in healthcare, automotive, aviation catering and
            industrial asset tracking too —{' '}
            <a href="mailto:tracy.zhang@boingtech.com" className="font-semibold text-signal underline underline-offset-4 hover:text-signal-strong">
              tell us your use case
            </a>
            .
          </p>
        </div>
      </section>
    </PageShell>
  )
}
