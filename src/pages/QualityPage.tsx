import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'

const CERTS = [
  {
    name: 'ISO 9001',
    detail: 'Quality management system, certified since 2011. Covers design, production and service of RFID inlays, labels and cards.',
  },
  {
    name: 'ISO 14001',
    detail: 'Environmental management system, certified since 2011 — waste, energy and chemical handling under a documented system.',
  },
  {
    name: 'RAIN RFID member',
    detail: 'Member of the RAIN RFID alliance, the industry body behind UHF EPC Gen2v2 standardization and adoption.',
  },
  {
    name: 'GS1 member',
    detail: 'Member of GS1, the global standards organization for identification — the backbone of retail EPC programs.',
  },
  {
    name: 'SMETA 4-pillar',
    detail: 'Sedex social audit covering labour, health & safety, environment and business ethics — passed at the Shanghai plant.',
  },
  {
    name: 'FSC® CoC (C204107)',
    detail: 'Forest Stewardship Council chain-of-custody certification for paper-based hangtags, labels and paper antennas.',
  },
]

const PROCESS = [
  '100% RF testing on inlay output — bad tags marked or rejected before converting',
  'Antenna designs aligned with ARC (Auburn RFID Lab) reference categories',
  'Incoming IC and material inspection with supplier lot traceability',
  'Wash, temperature and adhesion qualification on customer-specific protocols',
  'Same process documentation at both plants — Shanghai and Malaysia run one spec',
]

export default function QualityPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Quality' }]}
        kicker="Quality & certifications"
        title="Quality is a system, not a checkpoint"
        intro="Global RFID programs fail on consistency, not on demos. Boingtech runs one documented process across both plants — and carries the certifications your compliance team will ask for."
        img="/img/m-qc-inspection.jpg"
        alt="Camera inspection and RF test at a Boingtech verification station"
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Certifications & memberships</h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTS.map((c) => (
              <div key={c.name} className="reveal rounded-md border border-line bg-white p-6">
                <h3 className="font-display text-lg font-semibold tracking-tight">{c.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div>
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">Quality in the process</h2>
              <ul className="reveal mt-5 divide-y divide-[hsl(var(--line))] border-y border-line">
                {PROCESS.map((p) => (
                  <li key={p} className="flex items-start gap-3 py-3 text-sm text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="reveal mt-6 text-sm leading-relaxed text-ink-faint">
                Certificates and audit reports are shared under NDA during program qualification.
              </p>
            </div>
            <div className="space-y-6">
              <figure className="reveal overflow-hidden rounded-md border border-line">
                <img src="/img/m-encoding.jpg" alt="Inkjet encoding of UHF inlays at Boingtech" loading="lazy" className="h-64 w-full object-cover sm:h-80" />
                <figcaption className="bg-white px-4 py-2.5 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                  Inkjet encoding and verification — Boingtech personalization line
                </figcaption>
              </figure>
              <figure className="reveal overflow-hidden rounded-md border border-line">
                <img src="/img/m-qc-muhlbauer.jpg" alt="Operator running a Mühlbauer conversion line at Boingtech" loading="lazy" className="h-64 w-full object-cover sm:h-80" />
                <figcaption className="bg-white px-4 py-2.5 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                  Operator supervision — Mühlbauer converting line
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
