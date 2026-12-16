import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import PageShell from '@/components/PageShell'
import PageHero from '@/components/PageHero'
import raw from '@/data/stock.generated.json'
import { SUPPLY_POINTS, type StockData, type StockItem } from '@/data/stock'

const data = raw as StockData
const { meta, items } = data

const UNSPECIFIED = 'Other / unspecified'

const fmt = (n: number) => n.toLocaleString('en-US')

const techLabel = (t: string) => (t.trim() ? t : UNSPECIFIED)

function matches(item: StockItem, q: string) {
  const hay = `${item.code} ${item.pn} ${item.type} ${item.chip} ${item.family} ${item.size}`.toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((tok) => hay.includes(tok))
}

export default function StockPage() {
  const [search, setSearch] = useState('')
  const [tech, setTech] = useState('')
  const [family, setFamily] = useState('')
  const [size, setSize] = useState('')

  const techs = useMemo(() => Array.from(new Set(items.map((i) => techLabel(i.tech)))).sort(), [])
  const families = useMemo(() => {
    const counts = new Map<string, number>()
    for (const i of items) counts.set(i.family, (counts.get(i.family) ?? 0) + 1)
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).map(([f]) => f)
  }, [])

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (!tech || techLabel(i.tech) === tech) &&
          (!family || i.family === family) &&
          (!size || i.size.toLowerCase().includes(size.toLowerCase())) &&
          (!search || matches(i, search))
      ),
    [search, tech, family, size]
  )

  const filteredQty = useMemo(() => filtered.reduce((s, i) => s + i.qty, 0), [filtered])
  const hasFilters = Boolean(search || tech || family || size)
  const reset = () => {
    setSearch('')
    setTech('')
    setFamily('')
    setSize('')
  }

  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Stock' }]}
        kicker="Stock — updated monthly"
        title="Label stock available for short delivery"
        intro={`${meta.references} finished RFID label references in stock right now — ${fmt(
          meta.totalQty
        )} pieces across UHF and HF/NFC. Filter by technology, chip family or size, download the datasheet, and request a quotation.`}
        img="/img/stock-antenna-web.jpg"
        alt="UHF antenna web running through a Boingtech production line"
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          {/* Stats */}
          <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-[hsl(var(--line))] sm:grid-cols-4">
            {[
              { v: String(meta.references), k: 'references in stock' },
              { v: fmt(meta.totalQty), k: 'pieces available' },
              { v: String(meta.datasheetsAvailable ?? meta.withDatasheet), k: 'datasheets online' },
              { v: meta.updated, k: 'last update' },
            ].map((s) => (
              <div key={s.k} className="bg-white px-5 py-5">
                <dd className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{s.v}</dd>
                <dt className="mt-1 text-xs text-ink-faint">{s.k}</dt>
              </div>
            ))}
          </dl>

          {/* Filters */}
          <div className="reveal mt-10 grid grid-cols-1 gap-4 rounded-md border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label htmlFor="st-search" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                Search
              </label>
              <input
                id="st-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Code, part number, chip…"
                className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal"
              />
            </div>
            <div>
              <label htmlFor="st-tech" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                Technology
              </label>
              <select
                id="st-tech"
                value={tech}
                onChange={(e) => setTech(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal"
              >
                <option value="">All technologies</option>
                {techs.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="st-family" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                Chip family
              </label>
              <select
                id="st-family"
                value={family}
                onChange={(e) => setFamily(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal"
              >
                <option value="">All families</option>
                {families.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="st-size" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                Size contains
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="st-size"
                  type="search"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="50*30"
                  className="w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-sm outline-none focus:border-signal"
                />
                {hasFilters && (
                  <button
                    type="button"
                    onClick={reset}
                    className="shrink-0 rounded-sm border border-line px-3 py-2.5 text-sm font-semibold text-ink-soft hover:border-signal hover:text-signal"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          <p className="reveal mt-6 font-mono-data text-xs tracking-[0.14em] text-ink-faint uppercase" role="status">
            {filtered.length} reference{filtered.length === 1 ? '' : 's'} · {fmt(filteredQty)} pieces
            {hasFilters ? ' (filtered)' : ''}
          </p>

          {/* Table */}
          <div className="reveal mt-4 overflow-x-auto rounded-md border border-line bg-white">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-signal-tint/40">
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Code</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Part number</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Type</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Tech</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Chip</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Size</th>
                  <th scope="col" className="px-4 py-3 text-right font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Qty</th>
                  <th scope="col" className="px-4 py-3 text-right font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Pending</th>
                  <th scope="col" className="px-4 py-3 font-mono-data text-[11px] tracking-[0.14em] text-ink-faint uppercase">Datasheet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--line))]">
                {filtered.map((i) => (
                  <tr key={i.code} className="align-top transition-colors hover:bg-signal-tint/30">
                    <td className="px-4 py-3 font-mono-data text-xs whitespace-nowrap">{i.code}</td>
                    <td className="px-4 py-3 text-ink">{i.pn}</td>
                    <td className="px-4 py-3 text-ink-soft">{i.type}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-ink-soft">{techLabel(i.tech)}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-ink-soft">{i.chip}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-ink-soft">{i.size}</td>
                    <td className="px-4 py-3 text-right font-mono-data text-xs whitespace-nowrap">{fmt(i.qty)}</td>
                    <td className="px-4 py-3 text-right font-mono-data text-xs whitespace-nowrap">
                      {i.pending > 0 ? fmt(i.pending) : '—'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {i.ds.some((d) => d.web) ? (
                        <span className="flex flex-col gap-1">
                          {i.ds
                            .filter((d) => d.web)
                            .map((d) => (
                              <a
                                key={d.f}
                                href={`/datasheets/${encodeURIComponent(d.f)}`}
                                target="_blank"
                                rel="noopener"
                                className="font-semibold text-signal underline underline-offset-4 hover:text-signal-strong"
                              >
                                PDF
                              </a>
                            ))}
                        </span>
                      ) : (
                        <span className="text-ink-faint">on request</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-ink-soft">
                No reference matches these filters —{' '}
                <button type="button" onClick={reset} className="font-semibold text-signal underline underline-offset-4">
                  reset the filters
                </button>{' '}
                or ask us: the stock list is only part of what two plants can run.
              </p>
            )}
          </div>

          <div className="reveal mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-ink-faint">
              Quantities combine all production batches per reference; “pending” shows quantities on
              open production orders. Stock moves daily — confirm availability before ordering.
            </p>
            <a
              href="mailto:tracy.zhang@boingtech.com?subject=Stock%20quotation%20request"
              className="shrink-0 rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
            >
              Request a quotation
            </a>
          </div>
        </div>
      </section>

      {/* Supply programs */}
      <section className="border-y border-line-dark bg-night text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="reveal font-mono-data text-xs tracking-[0.22em] text-[#7ea0ff] uppercase">
                Beyond the shelf — stock programs
              </h2>
              <p className="reveal font-display mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Your rollout never waits for a production slot
              </p>
              <p className="reveal mt-4 text-base leading-relaxed text-white/70">
                Your reference is not in stock, or not in the volume you need? With 3 billion tags of
                annual capacity across two plants, Boingtech builds the stock strategy around your
                program.
              </p>
              <div className="reveal mt-8">
                <Link
                  to="/contact/"
                  className="inline-block rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
                >
                  Design your supply program
                </Link>
              </div>
            </div>
            <ul className="reveal divide-y divide-[hsl(var(--line-dark))] border-y border-line-dark lg:col-span-3">
              {SUPPLY_POINTS.map((s) => (
                <li key={s} className="flex items-start gap-3 py-4 text-sm leading-relaxed text-white/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
