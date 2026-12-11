import { useState, type FormEvent } from 'react'

const OFFICES = [
  {
    name: 'Headquarters — Shanghai',
    lines: ['No.166 Xuanchun Road, Sanzao Industrial Park', 'Pudong District, Shanghai 201399, China', 'Tel +86 21 5192 5935', 'info@boingtech.com'],
  },
  {
    name: 'Global Sales',
    lines: ['Tracy Zhang', 'tracy.zhang@boingtech.com'],
  },
  {
    name: 'Sales — China',
    lines: ['Sky Gao', 'sky.gao@boingtech.com'],
  },
  {
    name: 'Sales — Japan',
    lines: ['Yoko Watanabe', 'ywatanabe@boingtech.com'],
  },
  {
    name: 'Sales — USA',
    lines: ['Dimitri Desmons', 'Tel +1 206 755 5283', 'ddesmons@boingtech.com'],
  },
]

interface Errors {
  name?: string
  email?: string
  message?: string
}

export function ContactBody() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.'
    if (message.trim().length < 10) next.message = 'A few words about your project help us route you (min. 10 characters).'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const subject = encodeURIComponent(`Website enquiry — ${name.trim()}`)
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`)
    window.location.href = `mailto:info@boingtech.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-2">
            {OFFICES.map((o) => (
              <div key={o.name} className="reveal border-t-2 border-signal pt-4">
                <h3 className="font-display text-lg font-semibold tracking-tight">{o.name}</h3>
                <address className="mt-2 flex flex-col gap-0.5 text-sm not-italic text-ink-soft">
                  {o.lines.map((l) =>
                    l.includes('@') ? (
                      <a key={l} href={`mailto:${l}`} className="text-signal underline underline-offset-4 hover:text-signal-strong">
                        {l}
                      </a>
                    ) : (
                      <span key={l}>{l}</span>
                    )
                  )}
                </address>
              </div>
            ))}
          </div>

          <form onSubmit={onSubmit} noValidate className="reveal rounded-md border border-line bg-white p-6 sm:p-8 lg:col-span-3">
            {sent ? (
              <div role="status" className="flex h-full min-h-64 flex-col items-start justify-center">
                <p className="font-display text-2xl font-semibold tracking-tight">Your email client should be open.</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  We've pre-filled a message to <span className="font-mono-data">info@boingtech.com</span> with your enquiry.
                  Nothing opened? Write to us directly — or call Shanghai on +86 21 5192 5935.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-sm border border-line px-4 py-2 text-sm font-semibold text-ink-soft hover:border-signal hover:text-signal"
                >
                  Edit my message
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                      Name
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'ct-name-err' : undefined}
                      className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-signal"
                    />
                    {errors.name && (
                      <p id="ct-name-err" role="alert" className="mt-1.5 text-sm text-[hsl(var(--destructive))]">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                      Work email
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'ct-email-err' : undefined}
                      className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-signal"
                    />
                    {errors.email && (
                      <p id="ct-email-err" role="alert" className="mt-1.5 text-sm text-[hsl(var(--destructive))]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="ct-msg" className="font-mono-data text-[11px] tracking-[0.18em] text-ink-faint uppercase">
                    Your project
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'ct-msg-err' : undefined}
                    placeholder="Volumes, application, target chip, timeline…"
                    className="mt-1.5 w-full rounded-sm border border-line bg-paper px-3 py-2.5 text-base outline-none focus:border-signal"
                  />
                  {errors.message && (
                    <p id="ct-msg-err" role="alert" className="mt-1.5 text-sm text-[hsl(var(--destructive))]">
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[hsl(var(--signal-strong))] sm:w-auto"
                >
                  Send enquiry
                </button>
                <p className="mt-3 text-xs text-ink-faint">
                  This opens your email client with a pre-filled message — nothing is stored on this site.
                </p>
              </>
            )}
          </form>
    </div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-3xl">
          <p className="reveal font-mono-data text-xs tracking-[0.22em] text-signal uppercase">05 — Contact</p>
          <h2 className="reveal font-display mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Tell us what you need to tag
          </h2>
          <p className="reveal mt-4 text-lg text-ink-soft">
            Samples, datasheets, a quotation or a full program review — the right engineer or sales
            lead answers, usually within one working day.
          </p>
        </div>
        <div className="mt-12">
          <ContactBody />
        </div>
      </div>
    </section>
  )
}
