export interface Application {
  slug: string
  name: string
  cardDesc: string
  img: string
  alt: string
  headline: string
  problem: string
  solution: string
  products: { slug: string; name: string }[]
  points: string[]
  figure?: { img: string; alt: string; caption: string }
}

export const APPLICATIONS: Application[] = [
  {
    slug: 'retail-apparel',
    name: 'Retail & Apparel',
    cardDesc: 'Hangtags and care labels that cut full-store inventory from days to hours.',
    img: '/img/a-retail-reader.jpg',
    alt: 'Handheld UHF reader counting Boingtech-tagged jeans in a stockroom',
    headline: 'Item-level RFID for retail: from source to store',
    problem:
      'Retailers lose sales to phantom stock: systems say it is in store, the shelf says otherwise. Manual counts are slow, error-prone and immediately out of date.',
    solution:
      'With a Boingtech hangtag or care label on every item, a full-store count takes under an hour at 99%+ accuracy. The same tag feeds loss prevention at the gate, faster checkout, and omnichannel fulfillment — ship-from-store only works when stock data is true.',
    products: [
      { slug: 'rfid-hangtag', name: 'RFID Hangtag' },
      { slug: 'rfid-care-label', name: 'RFID Care Label' },
      { slug: 'special-eas-tags', name: 'EAS + RFID Hardtag' },
    ],
    points: [
      'Source-tagging programs with encoding at the factory',
      'Dual-tech EAS+RFID hardtags: alarm and inventory in one',
      'FSC® paper hangtags for sustainability commitments',
      'Boxed by store/size/color for distribution-center automation',
    ],
    figure: {
      img: '/img/a-retail-checkout.jpg',
      alt: 'RFID self-checkout reading Boingtech-tagged garments',
      caption: 'RFID self-checkout — the whole basket read in one pass',
    },
  },
  {
    slug: 'logistics',
    name: 'Logistics & Supply Chain',
    cardDesc: 'Wet inlays and labels for carton, pallet and returnable-asset tracking.',
    img: '/img/a-logistics.jpg',
    alt: 'Warehouse racking with tagged cartons',
    headline: 'Cartons, pallets, assets: every unit visible',
    problem:
      'Supply chains run on scans, and scans need line of sight and human hands. Misrouted cartons, uncounted pallets and lost returnable assets quietly tax every shipment.',
    solution:
      'Boingtech UHF wet inlays and labels read in bulk through dock doors and conveyors — hundreds of tags per second, no line of sight. Returnable crates and assets carry durable constructions designed for hundreds of cycles.',
    products: [
      { slug: 'uhf-wet-inlay', name: 'UHF Wet Inlay' },
      { slug: 'rfid-label-ticket', name: 'RFID Label' },
      { slug: 'special-eas-tags', name: 'On-metal & Special Tags' },
    ],
    points: [
      'Antenna designs tuned for cardboard, plastic and metal proximity',
      'High-speed applicator-ready rolls with guaranteed register',
      'Freezer-grade adhesives for cold chain',
      'Dual-plant supply for global rollouts',
    ],
  },
  {
    slug: 'library',
    name: 'Library & Media',
    cardDesc: 'HF labels combining circulation, security and self-checkout in one tag.',
    img: '/img/a-library-dvd.jpg',
    alt: 'Boingtech round HF inlay applied to a DVD',
    headline: 'One tag for circulation, security and self-checkout',
    problem:
      'Libraries juggle barcodes for circulation, strips for security and staff time for everything — while patrons queue.',
    solution:
      'A single Boingtech HF label (ISO 15693) handles check-in, check-out, security gates and inventory wands. Self-checkout becomes self-evident. Boingtech is recognized as one of the top two label suppliers in the library market.',
    products: [
      { slug: 'hf-nfc-inlay', name: 'HF / NFC Inlay' },
      { slug: 'rfid-label-ticket', name: 'RFID Label' },
    ],
    points: [
      'ISO 15693 ICODE SLIX2 references proven across public and academic libraries',
      'Book, CD/DVD and media-case label formats',
      'Security-gate compatible, no separate EM strip needed',
      'Conversion services for existing collections',
    ],
  },
  {
    slug: 'luxury-jewelry',
    name: 'Luxury & Jewelry',
    cardDesc: 'Discreet tags and NFC authentication that protect high-value goods.',
    img: '/img/a-luxury.jpg',
    alt: 'Rings with a Boingtech RFID jewelry tag',
    headline: 'Authentication that never touches the design',
    problem:
      'Counterfeits drain luxury brands, and inventory of small high-value items is slow and risky. Any visible technology cheapens the object.',
    solution:
      'Miniaturized Boingtech tags — jewelry rattails, discreet NFC labels, tamper-evident seals — authenticate the product from factory to boutique. A consumer taps with a phone to verify; your staff inventory the vault in minutes.',
    products: [
      { slug: 'hf-nfc-inlay', name: 'HF / NFC Inlay' },
      { slug: 'special-eas-tags', name: 'Tamper-evident Tags' },
      { slug: 'uhf-dry-inlay', name: 'Miniature UHF Inlay' },
    ],
    points: [
      'NTAG 213TT tamper-evident authentication',
      'Jewelry-tag formats readable through display trays',
      'NFC consumer engagement without an app',
      'Boutique inventory in minutes, not hours',
    ],
  },
  {
    slug: 'fmcg',
    name: 'FMCG & Food',
    cardDesc: 'Microwave-safe and compliance-ready RFID labels for food and consumer goods.',
    img: '/img/a-fmcg-microwave.jpg',
    alt: 'Boingtech UHF microwave-safe label on a fresh food tray',
    headline: 'Your current label, upgraded with RFID',
    problem:
      'FMCG brands face gray-market diversion, counterfeiting, food-waste pressure and retail compliance mandates — without changing the packaging lines that run at full speed.',
    solution:
      'Boingtech builds the RFID inlay into your existing label construction: same supplier flow, same applicators. UHF labels feed retail compliance, inventory and expiry-management programs — including microwave-safe constructions for fresh and ready-meal packaging.',
    products: [
      { slug: 'rfid-label-ticket', name: 'RFID Label' },
      { slug: 'uhf-wet-inlay', name: 'UHF Wet Inlay' },
      { slug: 'special-eas-tags', name: 'Microwave-safe & Special Tags' },
    ],
    points: [
      'Drop-in label constructions for existing packaging lines',
      'Microwave-safe UHF labels for fresh and ready-meal trays',
      'Retail-compliance (Mandate) experience at scale',
      'FSC® and paper-antenna options for ESG goals',
    ],
  },
  {
    slug: 'beauty-cosmetics',
    name: 'Beauty & Cosmetics',
    cardDesc: 'Tamper-evident seals and NFC authentication that protect beauty brands.',
    img: '/img/a-fmcg.jpg',
    alt: 'Boingtech RFID label applied to a consumer product',
    headline: 'Protect the brand behind the bottle',
    problem:
      'Beauty is one of the most counterfeited and diverted categories in retail. Premium packaging leaves no room for visible technology, yet brands need authentication, traceability and retail compliance at item level.',
    solution:
      'Boingtech tamper-evident seals and discreet NFC labels authenticate each bottle, jar or palette from factory to shelf. A consumer taps with a phone to verify; your retail partners inventory the counter in minutes.',
    products: [
      { slug: 'hf-nfc-inlay', name: 'HF / NFC Inlay' },
      { slug: 'special-eas-tags', name: 'Tamper-evident Seal' },
      { slug: 'rfid-label-ticket', name: 'RFID Label' },
    ],
    points: [
      'Tamper-evident seals that break on first opening',
      'NFC consumer authentication without an app',
      'Small-format labels for jars, bottles and palettes',
      'Retail-compliance labeling for beauty chains and e-commerce',
    ],
  },
  {
    slug: 'ticketing-access',
    name: 'Ticketing & Access',
    cardDesc: 'Tickets, cards and credentials, printed and encoded to your specification.',
    img: '/img/p-ticket.jpg',
    alt: 'Boingtech RFID ticket close-up',
    headline: 'Tickets and credentials that just work at the gate',
    problem:
      'Events and transport need credentials that validate in a fraction of a second, survive pockets and rain, and resist duplication.',
    solution:
      'Boingtech prints and encodes HF tickets, cards and badges in-house — paper tickets for single events, durable cards for season passes and access control, all verified before shipping.',
    products: [
      { slug: 'rfid-card', name: 'RFID Card' },
      { slug: 'rfid-label-ticket', name: 'RFID Ticket' },
      { slug: 'hf-nfc-inlay', name: 'HF / NFC Inlay' },
    ],
    points: [
      'ISO 14443 / NFC credentials readable by phones',
      'Secure IC options against cloning',
      'Fast personalization for event deadlines',
      'Paper ticket constructions that de-ink responsibly',
    ],
  },
]
