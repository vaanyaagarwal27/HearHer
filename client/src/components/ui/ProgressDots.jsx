export default function ProgressDots({ step, total }) {
  return (
    // The outer div holds both the dot row and the text label as a column.
    // gap-2 = 8px, matching the mockup's gap between dots row and "Step N of M" text.
    <div className="flex flex-col gap-2">

      {/* aria-hidden removes the entire dot row from the accessibility tree.
          The "Step N of M" text below is the only thing screen readers announce.
          Duplicating the information as "dot dot pill dot" would be noise. */}
      <div aria-hidden="true" className="flex gap-2">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1          // 1-based step number for this dot

          if (n < step) {
            // DONE — steps before the current one.
            // Filled 10×10px circle. rounded-full on a square gives a circle.
            return <span key={n} className="w-[10px] h-[10px] rounded-full bg-ink" />
          }

          if (n === step) {
            // CURRENT — the active step.
            // Same height and colour as a done dot but 28px wide, making a pill.
            // rounded-full on a 28×10 rectangle produces the pill from the mockup.
            return <span key={n} className="w-[28px] h-[10px] rounded-full bg-ink" />
          }

          // FUTURE — steps that haven't happened yet.
          // 10×10px circle, transparent inside, 2px ink border.
          // box-border keeps the border inside the declared dimensions so the dot
          // row doesn't shift when a future dot becomes a filled done dot.
          return <span key={n} className="w-[10px] h-[10px] rounded-full border-2 border-ink box-border" />
        })}
      </div>

      {/* This is the accessible label for the whole progress indicator.
          text-[17px] and text-ink-muted match the mockup exactly. */}
      <p className="text-[17px] text-ink-muted">Step {step} of {total}</p>
    </div>
  )
}
