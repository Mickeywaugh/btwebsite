import { Link } from 'react-router'
import { APPLICATIONS } from '@/data/applications'
import { ApplicationCard } from '@/components/cards'

export default function Applications() {
  return (
    <section id="applications" className="scroll-mt-20 border-y border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">02 — Applications</p>
            <h2 className="reveal font-display mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Where Boingtech tags go to work
            </h2>
            <p className="reveal mt-4 text-lg text-ink-soft">
              Six verticals, one constant: a tag that reads every time, at the volumes your program needs.
            </p>
          </div>
          <Link
            to="/applications/"
            className="reveal inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-signal hover:text-signal-strong"
          >
            All application pages
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {APPLICATIONS.map((a) => (
            <ApplicationCard key={a.slug} application={a} />
          ))}
        </div>
      </div>
    </section>
  )
}
