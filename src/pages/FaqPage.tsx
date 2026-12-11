import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { FAQ } from '@/data/content'

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
        kicker="FAQ"
        title="RFID questions, answered by the people who make the tags"
        intro="HF or UHF? Dry or wet? Which chip, which adhesive, which plant? The questions every RFID program asks — with straight answers."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div>
            {FAQ.map((f) => (
              <details key={f.q} className="reveal group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-semibold tracking-tight hover:text-signal">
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
                <p className="pb-6 text-base leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="reveal mt-12 rounded-md border border-line bg-white p-6 text-base text-ink-soft">
            Your question is not here?{' '}
            <a href="mailto:tracy.zhang@boingtech.com" className="font-semibold text-signal underline underline-offset-4 hover:text-signal-strong">
              Ask our sales engineers
            </a>{' '}
            — answers typically come back within one working day.
          </p>
        </div>
      </section>
    </PageShell>
  )
}
