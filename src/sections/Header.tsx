import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'

const NAV = [
  { label: 'Products', to: '/products/' },
  { label: 'Applications', to: '/applications/' },
  { label: 'Manufacturing', to: '/manufacturing/' },
  { label: 'Company', to: '/company/' },
  { label: 'Stock', to: '/stock/' },
  { label: 'Contact', to: '/contact/' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
        scrolled || open ? 'bg-white/95 backdrop-blur border-line' : 'bg-white/80 backdrop-blur border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center" aria-label="Boingtech home">
          <img src="/img/btlogo.svg" alt="Boingtech" className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-signal ${
                  isActive ? 'text-signal' : 'text-ink-soft'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact/"
            className="rounded-sm bg-signal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))]"
          >
            Request samples
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-sm px-2 py-3 text-base font-medium hover:bg-signal-tint hover:text-signal ${
                      isActive ? 'text-signal' : 'text-ink-soft'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 pb-3">
              <Link
                to="/contact/"
                onClick={() => setOpen(false)}
                className="block rounded-sm bg-signal px-4 py-3 text-center text-base font-semibold text-white"
              >
                Request samples
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
