import { Link } from 'react-router'

const COLS = [
  {
    title: 'Products',
    links: [
      { label: 'UHF dry inlay', to: '/products/uhf-dry-inlay/' },
      { label: 'UHF wet inlay', to: '/products/uhf-wet-inlay/' },
      { label: 'HF / NFC inlay', to: '/products/hf-nfc-inlay/' },
      { label: 'Care label', to: '/products/rfid-care-label/' },
      { label: 'Hangtag', to: '/products/rfid-hangtag/' },
      { label: 'Stock references', to: '/stock/' },
      { label: 'All products', to: '/products/' },
    ],
  },
  {
    title: 'Applications',
    links: [
      { label: 'Retail & apparel', to: '/applications/retail-apparel/' },
      { label: 'Logistics', to: '/applications/logistics/' },
      { label: 'Library', to: '/applications/library/' },
      { label: 'Luxury & jewelry', to: '/applications/luxury-jewelry/' },
      { label: 'All applications', to: '/applications/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Manufacturing', to: '/manufacturing/' },
      { label: 'Quality & certifications', to: '/quality/' },
      { label: 'Our history', to: '/company/' },
      { label: 'Newsroom', to: '/newsroom/' },
      { label: 'FAQ', to: '/faq/' },
      { label: 'Contact', to: '/contact/' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center rounded-sm bg-white px-3 py-2" aria-label="Boingtech home">
              <img src="/img/btlogo.svg" alt="Boingtech" className="h-7 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Shanghai Boing Information Technology Co., Ltd. — vertically integrated RFID tag
              manufacturer. HF &amp; UHF inlays, labels, care labels, hangtags and cards.
            </p>
            <p className="mt-4 font-mono-data text-xs text-white/40">
              Shanghai · Malaysia · 3 B tags/year · est. 2009
            </p>
          </div>
          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-mono-data text-[11px] tracking-[0.18em] text-white/40 uppercase">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-white/70 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-line-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">© 2009–2026 Shanghai Boing Information Technology Co., Ltd. All rights reserved.</p>
          <p className="font-mono-data text-xs text-white/30">沪ICP备09016757号-1</p>
        </div>
      </div>
    </footer>
  )
}
