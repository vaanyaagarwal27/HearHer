import { useEffect, useRef } from 'react'

// Shared building blocks for the pain board.
// Accessibility rules this file enforces:
//  - large tap targets, visible focus rings, no transitions/animations
//  - selection is shown by a thick border + a checkmark badge, never colour alone

export const focusRing =
  'focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-blue-700'

export function CheckBadge({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-slate-900 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  )
}

/**
 * A big selectable tile: icon on top, word underneath.
 * `tone` lets a tile carry an extra colour (intensity), but selection never
 * depends on it.
 */
export function ChoiceTile({ selected, onSelect, icon, label, sublabel, tone = '', className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={[
        'relative flex flex-col items-center justify-center gap-2 rounded-3xl p-3 text-center',
        'min-h-[120px] min-w-[120px] cursor-pointer select-none',
        selected
          ? 'border-[6px] border-slate-900 shadow-[0_0_0_4px_white,0_0_0_8px_#0f172a]'
          : 'border-2 border-slate-400 hover:border-slate-700',
        tone || (selected ? 'bg-violet-100' : 'bg-white hover:bg-slate-50'),
        focusRing,
        className,
      ].join(' ')}
    >
      {selected && <CheckBadge />}
      <span className="flex min-h-0 flex-1 items-center justify-center" aria-hidden="true">
        {icon}
      </span>
      <span className="flex flex-col items-center gap-1">
        <span className="text-xl font-bold leading-tight text-slate-900 sm:text-2xl">{label}</span>
        {sublabel && <span className="text-lg font-semibold text-slate-800">{sublabel}</span>}
      </span>
    </button>
  )
}

function ArrowIcon({ dir = 'left' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === 'left' ? <path d="M15 5l-7 7 7 7M8 12h12" /> : <path d="M9 5l7 7-7 7M16 12H4" />}
    </svg>
  )
}

export function BackButton({ onClick, label = 'Back' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-14 min-w-[120px] items-center justify-center gap-2 rounded-2xl border-2 border-slate-700 bg-white px-4 text-xl font-bold text-slate-900 hover:bg-slate-100 cursor-pointer ${focusRing}`}
    >
      <ArrowIcon dir="left" />
      {label}
    </button>
  )
}

export function NextButton({ onClick, disabled, label = 'Next' }) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      aria-disabled={disabled}
      className={[
        'flex min-h-14 min-w-[140px] items-center justify-center gap-2 rounded-2xl border-2 px-5 text-xl font-bold',
        disabled
          ? 'cursor-not-allowed border-dashed border-slate-400 bg-slate-100 text-slate-600'
          : 'cursor-pointer border-slate-900 bg-slate-900 text-white hover:bg-slate-700',
        focusRing,
      ].join(' ')}
    >
      {label}
      <ArrowIcon dir="right" />
    </button>
  )
}

/** Step dots: filled vs hollow circles, plus the words "Step X of Y". */
function StepDots({ step, total }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-2" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-4 w-4 rounded-full border-2 border-slate-900 ${i < step ? 'bg-slate-900' : 'bg-white'}`}
          />
        ))}
      </div>
      <span className="text-lg font-semibold text-slate-800">
        Step {step} of {total}
      </span>
    </div>
  )
}

/**
 * Full-height screen: back button + progress on top, the one question,
 * the options (flex-1, never scroll on normal screens), then the Next button.
 */
export function Screen({ step, total = 3, title, onBack, backLabel, footer, hint, children }) {
  const headingRef = useRef(null)

  // Move focus to the question when a screen appears, so keyboard and
  // screen-reader users start at the top of the new step.
  useEffect(() => {
    headingRef.current?.focus()
  }, [title])

  return (
    <div className="flex h-dvh flex-col gap-3 bg-amber-50 p-3 sm:gap-4 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <BackButton onClick={onBack} label={backLabel} />
        {step ? <StepDots step={step} total={total} /> : null}
      </header>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="text-center text-3xl font-extrabold text-slate-900 outline-none sm:text-4xl"
      >
        {title}
      </h1>

      <main className="flex min-h-0 flex-1 flex-col">{children}</main>

      <footer className="flex flex-wrap items-center justify-end gap-3">
        {hint && (
          <p className="w-full text-center text-xl font-bold text-slate-900 sm:mr-auto sm:w-auto sm:text-left" aria-live="polite">
            {hint}
          </p>
        )}
        {footer}
      </footer>
    </div>
  )
}
