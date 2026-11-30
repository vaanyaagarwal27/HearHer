// Selected-state shadow uses a CSS variable — no hex code in this file.
const SELECTED_SHADOW = '0 4px 0 var(--color-ink)'

// All face SVGs use CSS-variable fills so they stay paper/ink regardless of the
// row's text colour.  The face circle is always paper; features are always ink.
// This matters for "A lot": the row text turns paper-light, but the face
// must NOT inherit that — it needs its own explicit ink colour for the features.
const FACE_PAPER = 'var(--color-paper)'
const FACE_INK   = 'var(--color-ink)'

function MildFace() {
  return (
    <svg aria-hidden="true" width="72" height="72" viewBox="0 0 48 48"
      fill="none" stroke={FACE_INK} strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="19" fill={FACE_PAPER} />
      {/* Dot eyes */}
      <circle cx="18" cy="21" r="1.6" fill={FACE_INK} />
      <circle cx="30" cy="21" r="1.6" fill={FACE_INK} />
      {/* Flat / neutral mouth */}
      <path d="M18 30h12" />
    </svg>
  )
}

function ModerateFace() {
  return (
    <svg aria-hidden="true" width="72" height="72" viewBox="0 0 48 48"
      fill="none" stroke={FACE_INK} strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="19" fill={FACE_PAPER} />
      {/* Angled brow lines (worried look) */}
      <path d="M15.5 19.5l4.5 1.5" />
      <path d="M32.5 19.5L28 21" />
      {/* Downward frown curve */}
      <path d="M17 32c2.5-2.5 11.5-2.5 14 0" />
    </svg>
  )
}

function SevereFace() {
  return (
    <svg aria-hidden="true" width="72" height="72" viewBox="0 0 48 48"
      fill="none" stroke={FACE_INK} strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="19" fill={FACE_PAPER} />
      {/* Pointed / angry eye-line chevrons */}
      <path d="M15 18l5 3-5 3" />
      <path d="M33 18l-5 3 5 3" />
      {/* Filled mouth shape — the z closes the path; fill makes it solid ink */}
      <path d="M17 34c1.5-4 12.5-4 14 0z" fill={FACE_INK} />
    </svg>
  )
}

// Per-level config — no hex codes, only token class names and counts.
const CONFIG = {
  mild: {
    label:        'A little',
    barsFilled:   1,            // 1 filled bar, 2 outlined
    bg:           'bg-sage-light',
    text:         'text-ink',
    barFilled:    'bg-ink',
    barEmpty:     'border-2 border-ink box-border',
    Face:         MildFace,
  },
  moderate: {
    label:        'Medium',
    barsFilled:   2,            // 2 filled bars, 1 outlined
    bg:           'bg-mustard',
    text:         'text-ink',
    barFilled:    'bg-ink',
    barEmpty:     'border-2 border-ink box-border',
    Face:         ModerateFace,
  },
  severe: {
    label:        'A lot',
    barsFilled:   3,            // all 3 bars filled
    bg:           'bg-oxblood',
    text:         'text-paper-light',   // text inverts on the dark background
    barFilled:    'bg-paper-light',     // bars also invert
    barEmpty:     'border-2 border-paper-light box-border',
    Face:         SevereFace,
  },
}

export default function PainLevelRow({ level, selected = false, onClick }) {
  const { label, barsFilled, bg, text, barFilled, barEmpty, Face } = CONFIG[level]

  return (
    // relative — needed so the absolutely positioned tick badge stays inside the row.
    // h-[116px] and rounded-[26px] come directly from the mockup.
    // px-[22px] and gap-[18px] match padding and face-to-text gap in the mockup.
    // text-align:left is the default for divs but buttons reset it; text-left restores it.
    <button
      onClick={onClick}
      aria-pressed={selected}
      style={selected ? { boxShadow: SELECTED_SHADOW } : undefined}
      className={[
        'relative h-[116px] rounded-[26px]',
        'flex items-center gap-[18px] px-[22px]',
        'cursor-pointer font-[inherit] text-left w-full',
        bg, text,
        selected
          ? 'border-[4px] border-ink'
          : 'border-2 border-ink',
      ].join(' ')}
    >
      {/* Tick badge — only on selected rows.
          Paper circle (not ink like in ChoiceTile) because the oxblood
          background is dark; the badge inverts so it stays visible.
          Absolutely positioned at top-3=12px, right-3=12px per the mockup. */}
      {selected && (
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 size-8 rounded-full bg-paper flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24"
            fill="none" stroke={FACE_INK} strokeWidth="3.2"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      )}

      {/* Face icon — always 72px, always paper background with ink features */}
      <Face />

      {/* Text column — flex-1 so it fills remaining space after the face */}
      <span className="flex flex-col gap-2 flex-1">
        {/* text-[27px] font-bold matches the 27px/700 label in the mockup */}
        <span className="text-[27px] font-bold">{label}</span>

        {/* Intensity bars — purely decorative, so aria-hidden.
            3 bars total; barsFilled determines how many get the filled class. */}
        <span aria-hidden="true" className="flex gap-[5px]">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className={`w-[26px] h-[10px] rounded-[3px] ${i < barsFilled ? barFilled : barEmpty}`}
            />
          ))}
        </span>
      </span>
    </button>
  )
}
