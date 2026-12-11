import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import { ContactBody } from '@/sections/Contact'

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        kicker="Contact"
        title="Tell us what you need to tag"
        intro="Samples, datasheets, a quotation or a full program review — the right engineer or sales lead answers, usually within one working day. Direct contacts for China, Japan, the USA and global programs below."
      />
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <ContactBody />
        </div>
      </section>
    </PageShell>
  )
}
