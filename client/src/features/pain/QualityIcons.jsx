// Hand-drawn inline SVG icons for pain quality. Simple, high-contrast, thick lines.
// All use currentColor for the ink so they follow text colour.

const base = {
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

// hammer -> pounding
export function HammerIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <g transform="rotate(-35 32 32)">
        <rect x="16" y="12" width="30" height="13" rx="2" fill="#94a3b8" />
        <rect x="28" y="25" width="7" height="31" rx="2.5" fill="#d6a46b" />
      </g>
      {/* impact lines */}
      <path d="M8 50 L14 47 M6 58 L14 55 M16 60 L19 54" />
    </svg>
  )
}

// needle -> sharp
export function NeedleIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <g transform="rotate(40 32 32)">
        <path d="M29 6 Q32 2 35 6 L34.5 46 L32 60 L29.5 46 Z" fill="#cbd5e1" />
        <ellipse cx="32" cy="12" rx="1.6" ry="4" fill="white" />
      </g>
      {/* thread */}
      <path d="M47 13 C 58 16, 56 30, 46 30 C 38 30, 40 40, 50 42" strokeWidth="2.5" />
      {/* sharp sparks at the tip */}
      <path d="M8 46 L4 44 M10 52 L5 54 M15 56 L13 61" />
    </svg>
  )
}

// rope -> squeezing
export function RopeIcon({ className }) {
  return (
    <svg {...base} className={className}>
      {/* soft shape pinched in the middle */}
      <path d="M18 8 C 6 8, 6 26, 22 28 L 42 28 C 58 26, 58 8, 46 8 Z" fill="#fecaca" />
      <path d="M22 38 C 6 40, 6 58, 18 58 L 46 58 C 58 58, 58 40, 42 38 Z" fill="#fecaca" />
      {/* rope band */}
      <rect x="14" y="27" width="36" height="12" rx="4" fill="#e7c38f" />
      <path d="M20 27 L16 39 M26 27 L22 39 M32 27 L28 39 M38 27 L34 39 M44 27 L40 39 M50 29 L46 39" strokeWidth="2.5" />
      {/* knot ends */}
      <path d="M50 33 C 56 34, 58 40, 60 44 M50 34 C 54 38, 54 44, 54 48" />
    </svg>
  )
}

// fire -> burning
export function FireIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path
        d="M32 5 C 40 17, 50 23, 48 40 C 47 52, 39 59, 32 59 C 24 59, 16 52, 16 41 C 16 32, 21 27, 24 19 C 28 27, 30 29, 32 30 C 30 22, 29 14, 32 5 Z"
        fill="#fb923c"
      />
      <path d="M32 34 C 37 40, 40 44, 39 50 C 38 55, 35 57, 32 57 C 28 57, 25 54, 25 50 C 25 45, 29 41, 32 34 Z" fill="#fde047" />
    </svg>
  )
}

// twisting cloth -> cramping
export function TwistIcon({ className }) {
  return (
    <svg {...base} className={className}>
      {/* the two loose ends */}
      <rect x="3" y="14" width="12" height="34" rx="2" fill="#93c5fd" />
      <rect x="49" y="14" width="12" height="34" rx="2" fill="#93c5fd" />
      {/* twisted middle: alternating lens shapes */}
      <path d="M15 14 C 22 18, 24 42, 26 48 L 15 48 Z" fill="#93c5fd" />
      <path d="M15 48 C 21 44, 24 20, 26 14" />
      <path d="M26 14 C 30 24, 34 40, 38 48 C 34 44, 30 22, 26 14 Z" fill="#93c5fd" />
      <path d="M26 48 C 30 40, 34 24, 38 14" />
      <path d="M38 14 C 42 20, 46 40, 49 48 L 49 14 Z" fill="#93c5fd" />
      <path d="M38 48 C 42 42, 46 20, 49 14" />
      {/* twist arrows */}
      <path d="M6 9 C 12 3, 20 3, 24 7 M20 3 L24 7 L19 9" />
      <path d="M58 55 C 52 61, 44 61, 40 57 M44 61 L40 57 L45 55" />
    </svg>
  )
}

const QUALITY_ICONS = {
  pounding: HammerIcon,
  sharp: NeedleIcon,
  squeezing: RopeIcon,
  burning: FireIcon,
  cramping: TwistIcon,
}

export function QualityIcon({ value, className }) {
  const Icon = QUALITY_ICONS[value]
  return Icon ? <Icon className={className} /> : null
}
