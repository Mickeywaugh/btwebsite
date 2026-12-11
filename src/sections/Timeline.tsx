const MILESTONES = [
  { year: '2009', text: 'Founded in Shanghai by RFID industry veterans.' },
  { year: '2011', text: 'ISO 9001 and ISO 14001 certified.' },
  { year: '2012', text: 'Entered the retail RFID label market.' },
  { year: '2015', text: 'Moved into the 10,000 m² modern plant; joined GS1.' },
  { year: '2016', text: 'Joined RAIN RFID; capacity reached 1 billion tags; 280+ staff.' },
  { year: '2019', text: 'Malaysia plant built; SMETA 4-pillar audit passed.' },
  { year: '2024', text: 'Capacity scaled to 3 billion tags; FSC® CoC certified; 380 people worldwide.' },
]

export function TimelineBody() {
  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5">
          <ol className="border-l-2 border-[hsl(var(--line))] lg:col-span-3">
            {MILESTONES.map((m) => (
              <li key={m.year} className="reveal relative pb-8 pl-8 last:pb-0">
                <span
                  className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-signal bg-paper"
                  aria-hidden="true"
                />
                <span className="font-mono-data text-sm font-medium text-signal">{m.year}</span>
                <p className="mt-1 max-w-xl text-base text-ink-soft">{m.text}</p>
              </li>
            ))}
          </ol>
          <figure className="reveal lg:col-span-2">
            <img
              src="/img/company-rd.jpg"
              alt="Antenna design work on a round HF inlay at Boingtech R&D"
              loading="lazy"
              className="h-72 w-full rounded-md object-cover sm:h-96"
            />
            <figcaption className="px-1 pt-2 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">
              Antenna design — Boingtech R&D
            </figcaption>
          </figure>
    </div>
  )
}

export default function Timeline() {
  return (
    <section id="company" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">04 — Company</p>
          <h2 className="reveal font-display mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Seventeen years of tag-making, one scale-up at a time
          </h2>
          <p className="reveal mt-4 text-lg text-ink-soft">
            Boingtech (Shanghai Boing Information Technology Co., Ltd.) supplies high-volume RFID
            products to companies in more than 30 countries — and is still run with the urgency of
            the startup it was in 2009.
          </p>
        </div>
        <div className="mt-12">
          <TimelineBody />
        </div>
      </div>
    </section>
  )
}
