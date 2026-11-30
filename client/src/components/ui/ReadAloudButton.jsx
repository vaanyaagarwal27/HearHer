import { useEffect } from 'react'
import { useAccessibility } from '../../context/AccessibilityContext'

const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window

export default function ReadAloudButton({ text }) {
  const { readAloud } = useAccessibility()

  // Cancel any in-progress speech when the component unmounts (screen change).
  useEffect(() => {
    return () => {
      if (speechSupported) window.speechSynthesis.cancel()
    }
  }, [])

  // Read aloud turned off in /settings: render nothing.
  if (!readAloud) return null

  function handleClick() {
    if (!speechSupported) return
    // Cancel anything already speaking before starting a new utterance,
    // so double-tapping restarts rather than queuing a second read.
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    window.speechSynthesis.speak(u)
  }

  // 56px circle (size-14 = 56px), 2px ink border, paper-light fill (closest token
  // to the rgba(255,255,255,.6) in the mockup), flex-centred icon inside.
  return (
    <button
      onClick={handleClick}
      aria-label="Read this page aloud"
      className="size-14 rounded-full border-2 border-ink bg-paper-light flex items-center justify-center cursor-pointer shrink-0"
    >
      {/* Inline SVG copied from the mockup. aria-hidden keeps it out of the
          accessibility tree — the button's aria-label already describes it. */}
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        <path d="M15.5 9a4 4 0 0 1 0 6" />
        <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
      </svg>
    </button>
  )
}
