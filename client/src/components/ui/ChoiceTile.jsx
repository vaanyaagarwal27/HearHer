// Selected-state shadow uses a CSS variable so there's no hex code in this file.
const SELECTED_SHADOW = '0 4px 0 var(--color-ink)'

export default function ChoiceTile({ icon, label, selected = false, onClick }) {
  return (
    // <button> gives keyboard access and correct semantics for free.
    // aria-pressed tells screen readers whether this choice is active.
    <button
      onClick={onClick}
      aria-pressed={selected}
      style={selected ? { boxShadow: SELECTED_SHADOW } : undefined}
      className={[
        // Fixed dimensions from the design spec
        'relative h-[136px] rounded-[26px]',
        // Column layout, centred content, gap between icon and label
        'flex flex-col items-center justify-center gap-2',
        // Inherit font so label matches the page's font-easy
        'font-[inherit] cursor-pointer p-0 w-full',
        // State-conditional styles
        selected
          ? 'border-[4px] border-ink bg-mustard text-ink'
          : 'border-2 border-ink bg-paper-light text-ink',
      ].join(' ')}
    >
      {/* Tick badge — only rendered when selected.
          aria-hidden: the tile's aria-pressed already communicates selection;
          the visual badge is redundant for screen readers. */}
      {selected && (
        <span
          aria-hidden="true"
          className="absolute top-[10px] right-[10px] size-[30px] rounded-full bg-ink flex items-center justify-center"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-paper"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      )}

      {/* Icon is an SVG passed in by the parent. aria-hidden is the parent's
          responsibility; we just render it at the right size. */}
      <span aria-hidden="true" className="size-[58px] flex items-center justify-center">
        {icon}
      </span>

      <span className="text-2xl font-bold">{label}</span>
    </button>
  )
}
