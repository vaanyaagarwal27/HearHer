// Body-part icons copied exactly from docs/mockups/2-pain-where.html.
// Each icon is a 58×58 body figure with one region highlighted in oxblood.
//
// How the colour works:
//   The SVG root sets stroke="currentColor", so every child path/circle/rect
//   that uses the default stroke inherits the icon's text colour (ink).
//   The oxblood highlight elements need a different colour on the same icon, so
//   they get className="text-oxblood". That sets CSS `color: var(--color-oxblood)`
//   on that element. Then fill="currentColor" or stroke="currentColor" on that
//   same element resolves to oxblood — not the parent's ink — because currentColor
//   always reads the *computed* color property of the *current* element.
//
// fillOpacity on AllOverIcon keeps the highlight semi-transparent; it is a
// separate SVG presentation attribute, not part of the colour, so it works
// alongside fill="currentColor" without needing a hex code.

const SVG = ({ children, ...props }) => (
  <svg
    width="58"
    height="58"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {children}
  </svg>
)

// Shared body-figure paths used in every icon
const Body = () => (
  <>
    <circle cx="24" cy="8" r="5" />
    <rect x="15" y="16" width="18" height="17" rx="4" />
    <path d="M15 19l-6 11" />
    <path d="M33 19l6 11" />
    <path d="M20 33l-1 12" />
    <path d="M28 33l1 12" />
  </>
)

export function TummyIcon(props) {
  return (
    <SVG {...props}>
      {/* Oxblood ellipse sits behind the body outline */}
      <ellipse cx="24" cy="27.5" rx="6" ry="3.8" className="text-oxblood" fill="currentColor" stroke="none" />
      <Body />
    </SVG>
  )
}

export function BackIcon(props) {
  return (
    <SVG {...props}>
      {/* Oxblood rect across the lower back, behind the body outline */}
      <rect x="16" y="26" width="16" height="6" rx="2" className="text-oxblood" fill="currentColor" stroke="none" />
      <Body />
      {/* Dashed spine line drawn on top to show the back */}
      <path d="M24 18v13" strokeDasharray="2 2.6" />
    </SVG>
  )
}

export function HeadIcon(props) {
  return (
    <SVG {...props}>
      {/* Oxblood fill under the head circle, then the ink outline drawn on top */}
      <circle cx="24" cy="8" r="5" className="text-oxblood" fill="currentColor" stroke="none" />
      <Body />
    </SVG>
  )
}

export function LegsIcon(props) {
  return (
    <SVG {...props}>
      <circle cx="24" cy="8" r="5" />
      <rect x="15" y="16" width="18" height="17" rx="4" />
      <path d="M15 19l-6 11" />
      <path d="M33 19l6 11" />
      {/* Leg paths drawn in oxblood at strokeWidth 4 to make them stand out */}
      <path d="M20 33l-1 12" className="text-oxblood" stroke="currentColor" strokeWidth="4" />
      <path d="M28 33l1 12" className="text-oxblood" stroke="currentColor" strokeWidth="4" />
    </SVG>
  )
}

export function ChestIcon(props) {
  return (
    <SVG {...props}>
      {/* Oxblood rect across the chest area, behind the body outline */}
      <rect x="17.5" y="18" width="13" height="6" rx="2.5" className="text-oxblood" fill="currentColor" stroke="none" />
      <Body />
    </SVG>
  )
}

export function AllOverIcon(props) {
  return (
    <SVG {...props}>
      {/* Head and torso both tinted oxblood at 45% opacity to show "everywhere" */}
      <circle cx="24" cy="8" r="5" className="text-oxblood" fill="currentColor" fillOpacity={0.45} stroke="none" />
      <rect x="15" y="16" width="18" height="17" rx="4" className="text-oxblood" fill="currentColor" fillOpacity={0.45} stroke="none" />
      <Body />
      {/* Extra arm-extension lines to reinforce "whole body" */}
      <path d="M5 9l3 1" />
      <path d="M43 9l-3 1" />
      <path d="M4 22h3" />
      <path d="M44 22h-3" />
    </SVG>
  )
}
