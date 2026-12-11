import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { NEWS } from '@/data/content'

function formatDate(iso: string) {
  const [y, m] = iso.split('-').map(Number)
  return new Date(y, m - 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
}

export default function NewsroomPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Newsroom' }]}
        kicker="Newsroom"
        title="News from the production line"
        intro="Capacity expansions, certifications, product launches and events — the milestones of a tag manufacturer shipping 3 billion units a year."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ol className="border-l-2 border-[hsl(var(--line))]">
            {NEWS.map((n) => (
              <li key={n.title} className="reveal relative pb-12 pl-8 last:pb-0">
                <span
                  className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-signal bg-paper"
                  aria-hidden="true"
                />
                <time dateTime={n.date} className="font-mono-data text-sm font-medium text-signal">
                  {formatDate(n.date)}
                </time>
                <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight text-balance">{n.title}</h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-soft">{n.text}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-14 border-t border-line pt-8 text-sm text-ink-faint">
            Press and analyst enquiries:{' '}
            <a href="mailto:info@boingtech.com" className="font-semibold text-signal underline underline-offset-4 hover:text-signal-strong">
              info@boingtech.com
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  )
}
