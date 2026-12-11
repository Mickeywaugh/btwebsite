import { Link } from 'react-router'
import PageShell from '@/components/PageShell'

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-night">
        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <div className="py-24 sm:py-32">
            <p className="font-mono-data text-xs tracking-[0.22em] text-[#7ea0ff] uppercase">404 — page not found</p>
            <h1 className="font-display mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
              This frequency reads nothing.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              The page you are looking for does not exist or has moved. Start again from one of these:
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="rounded-sm bg-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-[hsl(var(--signal-strong))]">
                Home
              </Link>
              <Link to="/products/" className="rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:border-white hover:bg-white/10">
                Products
              </Link>
              <Link to="/applications/" className="rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:border-white hover:bg-white/10">
                Applications
              </Link>
              <Link to="/contact/" className="rounded-sm border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:border-white hover:bg-white/10">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
