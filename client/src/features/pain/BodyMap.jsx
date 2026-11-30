// Inline SVG body map. Front-facing figure with clickable regions, plus a small
// back-view figure so "lower back" can be pointed at.
//
// The SVG is aria-hidden: keyboard and screen-reader users use the labelled
// buttons next to it (same state). Pointer users can tap the picture directly.

const INK = '#1e293b'
const SKIN = '#ffffff'
const REGION = '#e2e8f0'
const SELECTED = '#ddd6fe'

// Silhouette parts, centred on x = 0.
const ARM = 'M -58 96 Q -80 98 -84 122 L -98 228 Q -100 244 -88 246 Q -78 247 -76 234 L -64 150 Z'
const LEG = 'M -46 250 L -48 340 L -42 398 Q -41 410 -28 410 L -14 410 Q -6 410 -6 398 L -4 340 L 0 262 Z'
const TORSO = 'M -46 90 Q -62 92 -62 112 L -56 200 Q -54 232 -46 262 L 46 262 Q 54 232 56 200 L 62 112 Q 62 92 46 90 Z'

function SilhouetteParts(props) {
  return (
    <g {...props}>
      <circle cx="0" cy="42" r="26" />
      <rect x="-10" y="62" width="20" height="30" />
      <path d={TORSO} />
      <path d={ARM} />
      <path d={ARM} transform="scale(-1 1)" />
      <path d={LEG} />
      <path d={LEG} transform="scale(-1 1)" />
    </g>
  )
}

/** Outline drawn as a union: thick ink copy underneath, fill copy on top. */
function Silhouette({ fill = SKIN, strokeWidth = 8, back = false }) {
  return (
    <g>
      <SilhouetteParts fill={INK} stroke={INK} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <SilhouetteParts fill={fill} />
      {back && <path d="M 0 96 L 0 255" stroke={INK} strokeWidth="3" strokeDasharray="6 6" fill="none" />}
    </g>
  )
}

// Region shapes, in the same centred coordinates as the silhouette.
const REGION_SHAPES = {
  head: { view: 'front', shapes: [{ t: 'circle', cx: 0, cy: 42, r: 22 }], hit: [{ t: 'circle', cx: 0, cy: 42, r: 32 }], check: [30, 18] },
  chest: { view: 'front', shapes: [{ t: 'rect', x: -44, y: 102, width: 88, height: 56, rx: 18 }], check: [44, 102] },
  lower_abdomen: { view: 'front', shapes: [{ t: 'rect', x: -40, y: 196, width: 80, height: 56, rx: 18 }], check: [40, 196] },
  thighs: {
    view: 'front',
    shapes: [
      { t: 'rect', x: -42, y: 268, width: 34, height: 74, rx: 14 },
      { t: 'rect', x: 8, y: 268, width: 34, height: 74, rx: 14 },
    ],
    check: [44, 268],
  },
  lower_back: {
    view: 'back',
    shapes: [{ t: 'rect', x: -48, y: 178, width: 96, height: 76, rx: 20 }],
    hit: [{ t: 'rect', x: -62, y: 165, width: 124, height: 100, rx: 20 }],
    check: [48, 178],
  },
}

function Shape({ t, ...props }) {
  if (t === 'circle') return <circle {...props} />
  if (t === 'rect') return <rect {...props} />
  return <path {...props} />
}

function CheckMark({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} pointerEvents="none">
      <circle r="15" fill={INK} stroke="white" strokeWidth="4" />
      <path d="M -7 0.5 L -2 5.5 L 7 -5" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

function Defs() {
  return (
    <defs>
      {/* Diagonal hatch = "selected", visible without relying on colour. */}
      <pattern id="pain-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="10" height="10" fill={SELECTED} />
        <line x1="0" y1="0" x2="0" y2="10" stroke={INK} strokeWidth="3" />
      </pattern>
    </defs>
  )
}

function Region({ id, def, selected, onSelect, small = false }) {
  const strokeWidth = selected ? 6 : small ? 0 : 2.5
  return (
    <g
      onClick={onSelect ? () => onSelect(id) : undefined}
      style={onSelect ? { cursor: 'pointer' } : undefined}
      data-region={id}
    >
      {def.hit?.map((s, i) => <Shape key={`h${i}`} {...s} fill="transparent" />)}
      {def.shapes.map((s, i) => (
        <Shape
          key={i}
          {...s}
          fill={selected ? 'url(#pain-hatch)' : small ? 'none' : REGION}
          stroke={INK}
          strokeWidth={strokeWidth}
          strokeDasharray={selected || small ? undefined : '7 5'}
        />
      ))}
    </g>
  )
}

const FRONT_X = 115
const BACK_X = 280
const BACK_Y = 100
const BACK_SCALE = 0.6

/** The big, tappable body map for screen 1. */
export function BodyMap({ selected, onSelect }) {
  const whole = selected === 'whole_body'
  const pickWhole = () => onSelect('whole_body')
  const front = Object.entries(REGION_SHAPES).filter(([, d]) => d.view === 'front')
  const back = Object.entries(REGION_SHAPES).filter(([, d]) => d.view === 'back')
  const sel = REGION_SHAPES[selected]

  return (
    <svg viewBox="0 0 345 452" className="h-full max-h-full w-auto max-w-full" aria-hidden="true" focusable="false">
      <Defs />

      <g transform={`translate(${FRONT_X} 6)`}>
        <g onClick={pickWhole} style={{ cursor: 'pointer' }} data-region="whole_body">
          <Silhouette fill={whole ? 'url(#pain-hatch)' : SKIN} strokeWidth={whole ? 14 : 8} />
        </g>
        {front.map(([id, def]) => (
          <Region key={id} id={id} def={def} selected={selected === id} onSelect={onSelect} />
        ))}
        {sel?.view === 'front' && <CheckMark x={sel.check[0]} y={sel.check[1]} />}
        {whole && <CheckMark x={70} y={70} />}
        <text x="0" y="442" textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>Front</text>
      </g>

      <g transform={`translate(${BACK_X} ${BACK_Y})`}>
        <g transform={`scale(${BACK_SCALE})`}>
          <g onClick={pickWhole} style={{ cursor: 'pointer' }} data-region="whole_body">
            <Silhouette fill={whole ? 'url(#pain-hatch)' : SKIN} strokeWidth={whole ? 18 : 10} back />
          </g>
          {back.map(([id, def]) => (
            <Region key={id} id={id} def={def} selected={selected === id} onSelect={onSelect} />
          ))}
          {sel?.view === 'back' && <CheckMark x={sel.check[0]} y={sel.check[1]} scale={1.5} />}
        </g>
        <text x="0" y="272" textAnchor="middle" fontSize="20" fontWeight="700" fill={INK}>Back</text>
      </g>
    </svg>
  )
}

/** Small picture of one region, used on buttons and the confirmation screen. */
export function MiniBody({ region, className = 'h-12 w-12' }) {
  const def = REGION_SHAPES[region]
  const isBack = def?.view === 'back'
  const whole = region === 'whole_body'
  return (
    <svg viewBox="-110 -6 220 430" className={className} aria-hidden="true" focusable="false">
      <Silhouette fill={whole ? INK : SKIN} strokeWidth={14} back={isBack} />
      {def && (
        <g>
          {def.shapes.map((s, i) => (
            <Shape key={i} {...s} fill={INK} />
          ))}
        </g>
      )}
    </svg>
  )
}
