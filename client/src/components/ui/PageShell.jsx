export default function PageShell({ children }) {
  // bg-paper: matches the app background token so the shell is invisible on paper.
  // min-h-screen: tall enough to fill the viewport even when content is short.
  // flex + justify-center: centres the inner column horizontally on wide screens.
  return (
    <div className="bg-paper min-h-screen flex justify-center">
      {/* max-w-[430px]: caps the content at a phone-like width (390px mockup +
          a little breathing room). mx-auto redundantly centres it if flex is
          ever removed. px-6 = 24px side padding from the design spec.
          w-full ensures the column fills the available space up to the max. */}
      <div className="w-full max-w-[430px] mx-auto px-6">
        {children}
      </div>
    </div>
  )
}
