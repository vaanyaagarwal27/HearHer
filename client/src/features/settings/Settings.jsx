import { useNavigate } from 'react-router-dom'
import ChoiceTile from '../../components/ui/ChoiceTile'
import PageShell from '../../components/ui/PageShell'
import ReadAloudButton from '../../components/ui/ReadAloudButton'
import { useAccessibility } from '../../context/AccessibilityContext'

// Fixed pixel sizes on purpose: each tile previews its own size,
// so they must not scale with the current text-size setting.
const TEXT_SIZES = [
  { value: 'normal', label: 'Normal', previewClass: 'text-[20px]' },
  { value: 'large', label: 'Large', previewClass: 'text-[30px]' },
  { value: 'xlarge', label: 'Huge', previewClass: 'text-[40px]' },
]

function CheckIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function CrossIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

function OnOffGroup({ id, title, value, onChange }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-xl font-bold text-ink">{title}</h2>
      <div className="grid grid-cols-2 gap-[14px]">
        <ChoiceTile icon={<CheckIcon />} label="On" selected={value} onClick={() => onChange(true)} />
        <ChoiceTile icon={<CrossIcon />} label="Off" selected={!value} onClick={() => onChange(false)} />
      </div>
    </section>
  )
}

export default function Settings() {
  const navigate = useNavigate()
  const {
    textSize, highContrast, readAloud,
    setTextSize, setHighContrast, setReadAloud,
  } = useAccessibility()

  return (
    <PageShell>
      <div className="py-10 flex flex-col gap-8">
        <button
          onClick={() => navigate(-1)}
          className="text-[15px] font-medium underline py-2 self-start"
        >
          ← Back
        </button>

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-ink">Settings</h1>
          <ReadAloudButton text="Settings. Choose your text size. Turn high contrast on or off. Turn read aloud on or off." />
        </div>

        <section aria-labelledby="text-size-title" className="flex flex-col gap-3">
          <h2 id="text-size-title" className="text-xl font-bold text-ink">Text size</h2>
          <div className="grid grid-cols-3 gap-[14px]">
            {TEXT_SIZES.map(({ value, label, previewClass }) => (
              <ChoiceTile
                key={value}
                icon={<span className={`${previewClass} font-bold leading-none`}>Aa</span>}
                label={label}
                selected={textSize === value}
                onClick={() => setTextSize(value)}
              />
            ))}
          </div>
        </section>

        <OnOffGroup id="contrast-title" title="High contrast" value={highContrast} onChange={setHighContrast} />
        <OnOffGroup id="read-aloud-title" title="Read aloud" value={readAloud} onChange={setReadAloud} />
      </div>
    </PageShell>
  )
}