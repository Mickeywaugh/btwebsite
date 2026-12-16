export interface SpecRow {
  label: string
  value: string
}

export interface Product {
  slug: string
  name: string
  freq: string
  freqLabel: string
  cardDesc: string
  img: string
  alt: string
  headline: string
  intro: string
  specs: SpecRow[]
  features: string[]
  applications: { slug: string; name: string }[]
  faq: { q: string; a: string }[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'uhf-dry-inlay',
    name: 'UHF Dry Inlay',
    freq: 'UHF · 860–960 MHz',
    freqLabel: 'RAIN RFID / EPC Gen2v2',
    cardDesc: 'Antenna + chip on PET or paper substrate, ready for your converting process. RAIN RFID compliant designs for item-level tagging.',
    img: '/img/p-uhf-dry.jpg',
    alt: 'UHF inlays on the Boingtech converting line',
    headline: 'RAIN RFID dry inlays, engineered for your converting line',
    intro:
      'A dry inlay is the core of every RFID label: antenna and chip on a substrate, no adhesive. Boingtech designs and manufactures its own antennas in-house — aluminium etched or paper-based — and bonds chips on high-speed lines in Shanghai and Malaysia. You get a converter-ready input with consistent pitch, register and RF performance, roll after roll.',
    specs: [
      { label: 'Frequency', value: 'UHF 860–960 MHz (ETSI & FCC)' },
      { label: 'Protocol', value: 'EPC Class 1 Gen2v2 / ISO 18000-6C' },
      { label: 'IC options', value: 'Impinj Monza R6-P, M700/M800 · NXP UCODE 8/9 · Alien Higgs 3/4' },
      { label: 'Antenna sizes', value: 'from 44×44 mm to 95×24 mm — custom designs on request' },
      { label: 'Substrate', value: 'PET or paper (FSC® option)' },
      { label: 'Delivery', value: 'Roll — single-row, multi-row; register-marked on request' },
    ],
    features: [
      'In-house antenna design and processing, including paper-based antennas',
      'High-speed chip bonding with 100% RF-tested output',
      'ARC-aligned reference designs plus fully custom antennas',
      'Dual-plant supply: Shanghai and Malaysia',
    ],
    applications: [
      { slug: 'retail-apparel', name: 'Retail & Apparel' },
      { slug: 'logistics', name: 'Logistics & Supply Chain' },
    ],
    faq: [
      {
        q: 'What is the difference between a dry and a wet inlay?',
        a: 'A dry inlay is antenna + chip on a substrate without adhesive — it is the input converters laminate into labels or tags. A wet inlay adds adhesive and release liner, ready to apply directly. Boingtech produces both from the same antenna platforms.',
      },
      {
        q: 'Can Boingtech design a custom UHF antenna?',
        a: 'Yes. Antenna design is in-house: share your target material, read range and form factor and our engineers propose a design, with samples for validation before mass production.',
      },
    ],
  },
  {
    slug: 'uhf-wet-inlay',
    name: 'UHF Wet Inlay',
    freq: 'UHF · 860–960 MHz',
    freqLabel: 'Adhesive-backed, ready to apply',
    cardDesc: 'Adhesive-backed inlays on the roll for direct application — the workhorse of retail, logistics and supply-chain programs.',
    img: '/img/p-uhf-wet.jpg',
    alt: 'Inlay web and roll on a Boingtech production line',
    headline: 'Adhesive-backed UHF inlays at 3-billion-a-year scale',
    intro:
      'Wet inlays add adhesive and liner to the antenna-chip assembly, ready for direct application on cartons, items or assets. Because Boingtech controls every step — antenna, bonding, laminating — adhesive, liner and face materials are matched to your application surface: cardboard, plastic, glass or metal proximity.',
    specs: [
      { label: 'Frequency', value: 'UHF 860–960 MHz (ETSI & FCC)' },
      { label: 'Protocol', value: 'EPC Class 1 Gen2v2 / ISO 18000-6C' },
      { label: 'IC options', value: 'Impinj Monza R6-P · NXP UCODE 8/9 · Alien Higgs series' },
      { label: 'Adhesive', value: 'Acrylic permanent standard; freezer-grade and removable options' },
      { label: 'Delivery', value: 'Roll — single-row, multi-row, fanfold or sheet' },
      { label: 'Testing', value: '100% RF tested; bad-tag marking on request' },
    ],
    features: [
      'Matched adhesive + antenna packages for difficult surfaces',
      'High-volume supply programs with dual-plant resilience',
      'On-roll printing and encoding available as a service',
      'Consistent register for high-speed applicators',
    ],
    applications: [
      { slug: 'logistics', name: 'Logistics & Supply Chain' },
      { slug: 'fmcg', name: 'FMCG & Food' },
      { slug: 'beauty-cosmetics', name: 'Beauty & Cosmetics' },
    ],
    faq: [
      {
        q: 'Which adhesive should I choose for corrugated cartons?',
        a: 'Our standard permanent acrylic covers most corrugated applications; for recycled or low-energy board we validate a high-tack variant on your actual cartons before the program launches.',
      },
      {
        q: 'Do you support encoding on the roll?',
        a: 'Yes — EPC encoding, printing and verification are available in-house, so labels arrive ready to apply.',
      },
    ],
  },
  {
    slug: 'hf-nfc-inlay',
    name: 'HF / NFC Inlay',
    freq: 'HF · 13.56 MHz',
    freqLabel: 'ISO 14443 · ISO 15693 · NFC Forum',
    cardDesc: 'ISO 14443 / 15693 and NFC Forum compatible inlays for authentication, ticketing, library and consumer engagement.',
    img: '/img/p-hf-nfc.jpg',
    alt: 'Boingtech round HF inlay, antenna ref. 1020434',
    headline: 'HF and NFC inlays phones can read',
    intro:
      'HF inlays operate at 13.56 MHz — the frequency every smartphone speaks. Boingtech HF inlays cover ISO 14443, ISO 15693 and NFC Forum use cases: product authentication, consumer engagement, ticketing, library media and access. Round, square and card-format antennas are standard; custom shapes are an in-house design away.',
    specs: [
      { label: 'Frequency', value: 'HF 13.56 MHz' },
      { label: 'Protocols', value: 'ISO 14443A · ISO 15693 · NFC Forum Type 2/5' },
      { label: 'IC options', value: 'NXP NTAG 210/213/215/216/213TT · ICODE SLIX2 · MIFARE family' },
      { label: 'Antenna sizes', value: 'Ø 20 / 30 mm · 36×18 · 40×40 · 76×45 mm · card format' },
      { label: 'Delivery', value: 'Dry or wet inlay — roll, fanfold, unit or sheet' },
      { label: 'Substrate', value: 'PET or paper' },
    ],
    features: [
      'NFC Forum compatible designs readable by any smartphone',
      'Library-proven ISO 15693 references, one of the market’s top two supplier positions',
      'Tamper-evident NTAG 213TT options for authentication',
      'Card-format inlays for in-house or partner lamination',
    ],
    applications: [
      { slug: 'library', name: 'Library & Media' },
      { slug: 'luxury-jewelry', name: 'Luxury & Jewelry' },
      { slug: 'ticketing-access', name: 'Ticketing & Access' },
    ],
    faq: [
      {
        q: 'HF or UHF — which one for my project?',
        a: 'Rule of thumb: HF/NFC when a consumer phone must read the tag (authentication, engagement) or for item-level security at short range; UHF when you need bulk reading at distance — inventory, logistics. Many programs combine both; we manufacture the two families in-house.',
      },
      {
        q: 'Are Boingtech NFC inlays phone-compatible?',
        a: 'Yes — NFC Forum Type 2 (NTAG) and Type 5 (ICODE SLIX2) inlays read natively on iOS and Android without an app.',
      },
    ],
  },
  {
    slug: 'rfid-label-ticket',
    name: 'RFID Label & Ticket',
    freq: 'HF · UHF',
    freqLabel: 'Printed · encoded · verified',
    cardDesc: 'Finished printable labels and tickets on your specified face stock, thermal or thermal-transfer printable, encoded on request.',
    img: '/img/p-ticket.jpg',
    alt: 'Boingtech RFID ticket',
    headline: 'Finished RFID labels and tickets — printed, encoded, verified',
    intro:
      'Beyond inlays, Boingtech delivers the finished product: labels and tickets on your specified face stock, flexo or digital printed, EPC-encoded and 100% verified. FMCG brand labels, logistics shipping labels, event tickets — one supplier from antenna to ship-ready roll.',
    specs: [
      { label: 'Frequency', value: 'UHF 860–960 MHz or HF 13.56 MHz' },
      { label: 'Face stocks', value: 'Thermal paper, thermal-transfer, PP, PET, FSC® papers' },
      { label: 'Printing', value: 'Flexo up to 8 colors; variable data and barcode printing' },
      { label: 'Encoding', value: 'EPC / TID encoding with read-back verification' },
      { label: 'Delivery', value: 'Roll, fanfold or sheet — applicator-ready register' },
    ],
    features: [
      'One supplier from antenna design to printed, encoded label',
      'Compatible with standard thermal printers for on-site reprinting',
      'Serialization and database-managed EPC allocation',
      'Dual-plant production for global programs',
    ],
    applications: [
      { slug: 'fmcg', name: 'FMCG & Food' },
      { slug: 'beauty-cosmetics', name: 'Beauty & Cosmetics' },
      { slug: 'logistics', name: 'Logistics & Supply Chain' },
      { slug: 'ticketing-access', name: 'Ticketing & Access' },
    ],
    faq: [
      {
        q: 'Can you print our brand design on the label?',
        a: 'Yes — send artwork and we handle plates, printing and encoding. Free pre-production samples are part of every new reference.',
      },
    ],
  },
  {
    slug: 'rfid-care-label',
    name: 'RFID Care Label',
    freq: 'UHF · washable',
    freqLabel: 'Satin & nylon · sewn-in',
    cardDesc: 'Satin and nylon care labels with the inlay embedded inside — survives washing, reads through the garment lifecycle.',
    img: '/img/p-care-label-jeans.jpg',
    alt: 'Boingtech UHF care label sewn into a jeans waistband',
    headline: 'Care labels that survive the laundry — and still read',
    intro:
      'Boingtech embeds the UHF inlay inside satin or nylon care labels: the tag carries legal care information and the RFID identity in one sewn-in component. Built to survive domestic and industrial washing cycles, it tracks the garment from factory to store to end-of-life sorting — a favorite of apparel brands and rental/workwear operators.',
    specs: [
      { label: 'Frequency', value: 'UHF 860–960 MHz (EPC Gen2v2)' },
      { label: 'Materials', value: 'Woven or printed satin, nylon taffeta' },
      { label: 'Washability', value: 'Qualified for domestic & industrial wash cycles — test reports on request' },
      { label: 'IC options', value: 'Impinj Monza R6-P · NXP UCODE 9' },
      { label: 'Personalization', value: 'Brand print, care symbols, variable data, EPC encoding' },
    ],
    features: [
      'One component = legal care label + RFID identity',
      'In-house lamination protects chip and antenna through wash cycles',
      'Printed with your brand and care content',
      'Proven in apparel retail and uniform rental programs',
    ],
    applications: [{ slug: 'retail-apparel', name: 'Retail & Apparel' }],
    faq: [
      {
        q: 'How many wash cycles does the label survive?',
        a: 'Our washable constructions are qualified for industrial laundry conditions; the exact cycle count depends on your washing process — we run validation on your protocol before commitment.',
      },
    ],
  },
  {
    slug: 'rfid-hangtag',
    name: 'RFID Hangtag',
    freq: 'UHF',
    freqLabel: 'Brand-ready · FSC® paper option',
    cardDesc: 'Brand-ready hangtags with integrated inlay — your graphics, our antenna. The standard for apparel retail programs.',
    img: '/img/p-hangtag-jeans.jpg',
    alt: 'Boingtech RFID hangtags on stacked denim jeans',
    headline: 'The apparel industry’s favorite RFID format',
    intro:
      'The hangtag is where apparel RFID started, and still where most programs run. Boingtech produces hangtags with the inlay integrated between layers of your chosen card stock — offset printed with your graphics, encoded and verified, FSC®-certified paper available. Your designers see a hangtag; your supply chain sees a data carrier.',
    specs: [
      { label: 'Frequency', value: 'UHF 860–960 MHz (EPC Gen2v2)' },
      { label: 'Card stocks', value: 'Coated card 250–400 gsm · FSC® CoC certified options' },
      { label: 'Printing', value: 'Offset up to 6 colors + finishing: lamination, foil, UV, embossing' },
      { label: 'Encoding', value: 'EPC encoding, variable printing, 100% verification' },
      { label: 'Finishing', value: 'Die-cut shapes, stringing and eyelet options' },
    ],
    features: [
      'Your graphics, our antenna — no compromise on brand design',
      'FSC® chain-of-custody certified production (FSC C204107)',
      'Stringing and attachment services available',
      'Ships boxed by store/size/color for DC-level automation',
    ],
    applications: [{ slug: 'retail-apparel', name: 'Retail & Apparel' }],
    faq: [
      {
        q: 'Can the hangtag match our existing design exactly?',
        a: 'Yes — we reproduce your artwork and finishing (foil, emboss, lamination) with the inlay hidden inside. Physical approval samples precede every mass order.',
      },
    ],
  },
  {
    slug: 'special-eas-tags',
    name: 'Special & EAS Tags',
    freq: 'HF · UHF · EAS',
    freqLabel: 'On-metal · tamper-evident · dual-tech',
    cardDesc: 'EAS hardtags, on-metal labels and tamper-evident constructions for assets, cosmetics, wine & spirits and luxury goods.',
    img: '/img/p-eas-hand.jpg',
    alt: 'Boingtech dual-technology EAS + RFID hardtag',
    headline: 'When a standard inlay is not enough',
    intro:
      'Some problems need special constructions: metal surfaces that detune antennas, high-value goods that need tamper evidence, loss prevention that combines EAS and RFID in a single hardtag. Boingtech engineers these products in-house — from on-metal foam constructions to dual-technology EAS+RFID hardtags for apparel and cosmetics.',
    specs: [
      { label: 'Families', value: 'EAS hardtags · on-metal labels · tamper-evident seals' },
      { label: 'Frequencies', value: 'RF 8.2 MHz EAS · AM 58 kHz EAS · UHF RFID · HF/NFC' },
      { label: 'Dual-tech', value: 'EAS + UHF in one hardtag — alarm and inventory together' },
      { label: 'Tamper evidence', value: 'Destructible antennas and void constructions' },
      { label: 'Customization', value: 'Shape, color, branding and locking mechanism' },
    ],
    features: [
      'Dual-technology EAS+RFID hardtags reduce tag count per garment',
      'On-metal designs validated on your actual assets',
      'Tamper-evident wine & spirits and cosmetics seals',
      'Small engineering runs possible before mass production',
    ],
    applications: [
      { slug: 'retail-apparel', name: 'Retail & Apparel' },
      { slug: 'luxury-jewelry', name: 'Luxury & Jewelry' },
      { slug: 'fmcg', name: 'FMCG & Food' },
      { slug: 'beauty-cosmetics', name: 'Beauty & Cosmetics' },
    ],
    faq: [
      {
        q: 'Can EAS and RFID really share one hardtag?',
        a: 'Yes — our dual-tech hardtags carry the EAS resonator and the UHF inlay in one shell: one application step, alarm at the gate and inventory accuracy in the back office.',
      },
    ],
  },
  {
    slug: 'rfid-card',
    name: 'RFID Card',
    freq: 'HF · UHF · dual freq',
    freqLabel: 'In-house lamination',
    cardDesc: 'Card inlays and finished cards — lamination and card production in-house, from access control to event credentials.',
    img: '/img/p-card.jpg',
    alt: 'Boingtech HF card inlay',
    headline: 'Card inlays and finished cards, laminated in-house',
    intro:
      'Boingtech produces card inlays and finished RFID cards under the same roof: antenna, inlay, lamination, printing and personalization. Access control, transport, event credentials, loyalty — including dual-frequency cards that bridge HF access systems and UHF logistics.',
    specs: [
      { label: 'Frequencies', value: 'HF 13.56 MHz · UHF 860–960 MHz · dual-frequency' },
      { label: 'IC options', value: 'MIFARE family · NTAG · ICODE · UHF Monza / UCODE' },
      { label: 'Formats', value: 'CR80 standard · custom shapes' },
      { label: 'Materials', value: 'PVC, PET, recycled and paper card options' },
      { label: 'Personalization', value: 'Offset print, DOD inkjet, thermal, encoding' },
    ],
    features: [
      'Full in-house chain: inlay → lamination → printing → encoding',
      'Dual-frequency constructions for hybrid systems',
      'Event-grade fast turnarounds',
      'Recycled and paper card materials for ESG programs',
    ],
    applications: [{ slug: 'ticketing-access', name: 'Ticketing & Access' }],
    faq: [
      {
        q: 'Do you supply card inlays to card manufacturers?',
        a: 'Yes — many card factories buy our card inlays for their own lamination. We also deliver finished personalized cards when you prefer a single supplier.',
      },
    ],
  },
]
