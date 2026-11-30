// Original pain faces drawn for HearHer. Deliberately NOT based on the
// Wong-Baker FACES artwork (trademarked/licensed; cited as research basis only).
// Rounded-square faces, three levels, plus level bars so meaning never relies on colour.

const INK = '#0f172a'

const FACE_FILL = {
  mild: '#86efac', // green
  moderate: '#fde047', // yellow
  severe: '#fca5a5', // red
}

function Features({ level }) {
  const s = { stroke: INK, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }
  if (level === 'mild') {
    return (
      <g {...s}>
        <circle cx="24" cy="30" r="3.5" fill={INK} />
        <circle cx="48" cy="30" r="3.5" fill={INK} />
        {/* small wobbly mouth */}
        <path d="M24 50 Q 30 46, 36 50 T 48 50" />
      </g>
    )
  }
  if (level === 'moderate') {
    return (
      <g {...s}>
        {/* worried brows: raised in the middle */}
        <path d="M17 25 L 29 19" />
        <path d="M55 25 L 43 19" />
        <circle cx="24" cy="32" r="3.5" fill={INK} />
        <circle cx="48" cy="32" r="3.5" fill={INK} />
        {/* frown */}
        <path d="M23 54 Q 36 44, 49 54" />
      </g>
    )
  }
  return (
    <g {...s}>
      {/* squeezed-shut eyes */}
      <path d="M16 24 L 28 30 L 16 36" />
      <path d="M56 24 L 44 30 L 56 36" />
      {/* open, downturned mouth */}
      <path d="M22 56 Q 36 40, 50 56 Z" fill={INK} />
      {/* sweat drop */}
      <path d="M62 8 C 66 14, 68 18, 64 21 C 60 23, 57 18, 62 8 Z" fill="#bfdbfe" strokeWidth="2.5" />
    </g>
  )
}

export function PainFace({ level, className = 'h-24 w-24' }) {
  return (
    <svg viewBox="-2 -2 76 72" className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="68" height="64" rx="22" fill={FACE_FILL[level]} stroke={INK} strokeWidth="4" />
      <Features level={level} />
    </svg>
  )
}

/** 1, 2 or 3 filled bars: a shape cue for "how much", independent of colour. */
export function LevelBars({ level, className = 'h-6 w-16' }) {
  const n = { mild: 1, moderate: 2, severe: 3 }[level] ?? 0
  return (
    <svg viewBox="0 0 64 24" className={className} aria-hidden="true" focusable="false">
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={2 + i * 21}
          y={16 - i * 7}
          width="17"
          height={6 + i * 7}
          rx="2"
          fill={i < n ? INK : 'white'}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
    </svg>
  )
}
