const CAPABILITIES = [
  'Antenna processing — incl. paper-based antennas',
  'HF & UHF inlay manufacture',
  'Label converting & lamination',
  'Card production',
  'Printing & encoding services',
  'Custom antenna design',
]

const CERTS = ['ISO 9001', 'ISO 14001', 'RAIN RFID member', 'GS1 member', 'SMETA 4-pillar', 'FSC® CoC (C204107)']

const PLANTS = [
  {
    name: 'Shanghai, China',
    role: 'Headquarters & main plant',
    detail:
      'Sanzao Industrial Park, Pudong. 10,000 m² housing antenna processing, inlay and label manufacturing, lamination and card production.',
    img: '/img/m-operator-line.jpg',
    alt: 'Operator running a Boingtech converting and laminating line',
  },
  {
    name: 'Malaysia',
    role: 'Second plant · since 2019',
    detail:
      'Built to give global customers dual-origin resilience: tariff flexibility, continuity of supply, and shorter routes to Southeast Asia and beyond.',
    img: '/img/m-printer.jpg',
    alt: 'Quality control at a Boingtech production line',
  },
]

export function ManufacturingBody() {
  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PLANTS.map((p) => (
            <article key={p.name} className="reveal group overflow-hidden rounded-md border border-line-dark bg-night-raise">
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-72"
                />
                <span className="absolute top-3 left-3 rounded-sm bg-signal px-2.5 py-1 font-mono-data text-[10px] tracking-[0.14em] text-white uppercase">
                  {p.role}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{p.detail}</p>
              </div>
            </article>
          ))}
        </div>

        <figure className="reveal relative mt-6 overflow-hidden rounded-md border border-line-dark">
          <img
            src="/img/m-diecut2.jpg"
            alt="Die-cutting RFID labels on a magnetic cylinder at Boingtech"
            loading="lazy"
            className="h-64 w-full object-cover sm:h-96"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-sm bg-night/85 px-3 py-1.5 font-mono-data text-[11px] tracking-[0.14em] text-white">
            DIE-CUTTING RFID LABELS — BOINGTECH PRODUCTION LINE
          </figcaption>
        </figure>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="reveal">
            <h3 className="font-mono-data text-xs tracking-[0.22em] text-white/50 uppercase">In-house capabilities</h3>
            <ul className="mt-5 divide-y divide-[hsl(var(--line-dark))] border-y border-line-dark">
              {CAPABILITIES.map((c) => (
                <li key={c} className="flex items-center gap-3 py-3 text-sm text-white/80">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h3 className="font-mono-data text-xs tracking-[0.22em] text-white/50 uppercase">Certifications & memberships</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CERTS.map((c) => (
                <li key={c} className="rounded-sm border border-line-dark px-3 py-2 font-mono-data text-xs text-white/80">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/60">
              Audited social compliance, certified environmental management and chain-of-custody paper —
              the documentation your compliance team will ask for, already in place.
            </p>
          </div>
        </div>
    </>
  )
}

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="scroll-mt-20 bg-night text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">03 — Manufacturing</p>
          <h2 className="reveal font-display mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Two plants. One promise: 3 billion tags a year.
          </h2>
          <p className="reveal mt-4 text-lg text-white/70">
            Vertical integration is our quality system: every critical step — antenna, inlay,
            lamination, converting — happens inside Boingtech, not at a subcontractor.
          </p>
        </div>
        <div className="mt-12">
          <ManufacturingBody />
        </div>
      </div>
    </section>
  )
}
