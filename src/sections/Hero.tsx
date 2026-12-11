import { Link } from 'react-router'

const STATS = [
  { v: '3 Bn', k: 'tags produced / year' },
  { v: '2', k: 'plants — Shanghai & Malaysia' },
  { v: '30+', k: 'countries served' },
  { v: '2009', k: 'RFID veterans since' },
]

export default function Hero() {
  return (
    <section id="top" className="relative pt-16">
      <div className="relative overflow-hidden bg-night">
        <img
          src="/img/hero-dark.jpg"
          alt="UHF RFID inlays running through a Boingtech production line"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--night))]/95 via-[hsl(var(--night))]/80 to-[hsl(var(--night))]/55"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-36 lg:px-8">
          <p className="reveal font-mono-data text-xs tracking-[0.22em] text-white/70 uppercase">
            Vertically integrated RFID manufacturing · HF & UHF
          </p>
          <h1 className="reveal font-display mt-6 max-w-3xl text-5xl leading-[1.04] font-semibold tracking-tight text-white text-balance sm:text-7xl">
            The tag behind<br />the <span className="text-[#7ea0ff]">tag.</span>
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Three billion inlays, labels, care labels and hangtags a year — designed and made in our
            own plants in Shanghai and Malaysia, trusted by retailers, logistics providers and
            brands in more than 30 countries.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/products/"
              className="rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
            >
              Explore the product range
            </Link>
            <Link
              to="/contact/"
              className="rounded-sm border border-white/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Talk to an engineer
            </Link>
          </div>
          <p className="reveal mt-14 font-mono-data text-[11px] tracking-[0.18em] text-white/50 uppercase">
            In-house: antenna → inlay → label → encoded tag
          </p>
        </div>
      </div>

      <div className="bg-night-raise">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-[hsl(var(--line-dark))] px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
          {STATS.map((s) => (
            <div key={s.k} className="reveal px-2 py-7 lg:px-8">
              <dd className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{s.v}</dd>
              <dt className="mt-1 text-sm text-white/60">{s.k}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
