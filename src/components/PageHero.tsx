import { Link } from 'react-router'

export interface Crumb {
  label: string
  to?: string
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="reveal">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-data text-[11px] tracking-[0.16em] uppercase">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && (
              <span className="text-white/30" aria-hidden="true">
                /
              </span>
            )}
            {c.to ? (
              <Link to={c.to} className="text-white/60 transition-colors hover:text-white">
                {c.label}
              </Link>
            ) : (
              <span className="text-white/90" aria-current="page">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

interface PageHeroProps {
  kicker: string
  title: string
  intro?: string
  crumbs: Crumb[]
  img?: string
  alt?: string
}

/** Compact dark hero band for inner pages. */
export default function PageHero({ kicker, title, intro, crumbs, img, alt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-night pt-16">
      {img && (
        <>
          <img src={img} alt={alt ?? ''} className="absolute inset-0 h-full w-full object-cover" />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--night))]/95 via-[hsl(var(--night))]/85 to-[hsl(var(--night))]/60"
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Breadcrumb items={crumbs} />
        <p className="reveal mt-8 font-mono-data text-xs tracking-[0.22em] text-[#7ea0ff] uppercase">{kicker}</p>
        <h1 className="reveal font-display mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
          {title}
        </h1>
        {intro && <p className="reveal mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>}
      </div>
    </section>
  )
}
