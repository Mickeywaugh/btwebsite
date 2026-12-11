interface MotifProps {
  className?: string
  stroke?: string
}

/**
 * Stylised UHF inlay antenna — meandered dipole arms around a chip pad.
 * Decorative only; always rendered aria-hidden by callers.
 */
export function AntennaMark({ className = '', stroke = 'currentColor' }: MotifProps) {
  return (
    <svg viewBox="0 0 200 120" fill="none" className={className} aria-hidden="true" focusable="false">
      <g stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* left meander arm */}
        <path d="M96 60 H78 V38 H64 V82 H50 V30 H36 V90 H22 V52" />
        {/* right meander arm */}
        <path d="M104 60 H122 V38 H136 V82 H150 V30 H164 V90 H178 V52" />
        {/* chip pad */}
        <rect x="92" y="52" width="16" height="16" rx="2" fill={stroke} stroke="none" />
      </g>
    </svg>
  )
}

/** Concentric radio arcs, the Boingtech "signal" motif. */
export function RadioArcs({ className = '', stroke = 'currentColor' }: MotifProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true" focusable="false">
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round">
        <circle cx="60" cy="60" r="4" fill={stroke} stroke="none" />
        <path d="M60 44 a16 16 0 0 1 0 32" opacity="0.9" />
        <path d="M60 32 a28 28 0 0 1 0 56" opacity="0.6" />
        <path d="M60 20 a40 40 0 0 1 0 80" opacity="0.35" />
        <path d="M60 44 a16 16 0 0 0 0 32" opacity="0.9" />
        <path d="M60 32 a28 28 0 0 0 0 56" opacity="0.6" />
        <path d="M60 20 a40 40 0 0 0 0 80" opacity="0.35" />
      </g>
    </svg>
  )
}

/** Large background antenna field used in the hero — a row of repeated dipoles. */
export function AntennaField({ className = '', stroke = 'currentColor' }: MotifProps) {
  const cells = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <svg viewBox="0 0 800 200" fill="none" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {cells.map((i) => (
          <g key={i} transform={`translate(${i * 100}, 40)`}>
            <path d="M46 60 H36 V44 H28 V76 H20 V36 H12 V84 H4 V56" />
            <path d="M54 60 H64 V44 H72 V76 H80 V36 H88 V84 H96 V56" />
            <rect x="43" y="54" width="14" height="14" rx="2" fill={stroke} stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  )
}
