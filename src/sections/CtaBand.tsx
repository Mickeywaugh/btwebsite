import { Link } from 'react-router'
import { RadioArcs } from '@/components/Antenna'

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-signal text-white">
      <RadioArcs className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-white/20" />
      <RadioArcs className="pointer-events-none absolute -bottom-16 left-1/4 h-64 w-64 text-white/10" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="reveal font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Your next billion tags could ship from two continents.
          </h2>
          <p className="reveal mt-3 text-lg text-white/85">
            Send us your spec — samples and a quotation back within one working day.
          </p>
        </div>
        <Link
          to="/contact/"
          className="reveal shrink-0 rounded-sm bg-white px-7 py-3.5 text-base font-semibold text-signal-strong transition-colors hover:bg-signal-tint"
        >
          Start your project
        </Link>
      </div>
    </section>
  )
}
