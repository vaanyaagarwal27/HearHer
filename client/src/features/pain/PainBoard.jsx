import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ChoiceTile from '../../components/ui/ChoiceTile'
import PainLevelRow from '../../components/ui/PainLevelRow'
import ProgressDots from '../../components/ui/ProgressDots'
import Button from '../../components/ui/Button'
import ReadAloudButton from '../../components/ui/ReadAloudButton'
import {
  TummyIcon, BackIcon, HeadIcon, LegsIcon, ChestIcon, AllOverIcon,
} from '../../components/ui/bodyIcons'
import { QualityIcon } from './QualityIcons'
import { LOCATIONS, QUALITIES, INTENSITIES, TIMINGS, labelFor } from './painOptions'
import { apiPost } from '../../lib/api'

// --- Icons ---

const LOCATION_ICONS = {
  lower_abdomen: TummyIcon,
  lower_back:    BackIcon,
  head:          HeadIcon,
  thighs:        LegsIcon,
  chest:         ChestIcon,
  whole_body:    AllOverIcon,
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="24" r="18" />
      <path d="M24 13v11l7 4" />
    </svg>
  )
}

function WaveIcon() {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 24 C8 14, 12 14, 16 24 C20 34, 24 34, 28 24 C32 14, 36 14, 40 24" />
    </svg>
  )
}

function WalkIcon() {
  return (
    <svg aria-hidden="true" width="58" height="58" viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="7" r="4" />
      <path d="M24 11v14" />
      <path d="M24 17l-7 9" />
      <path d="M24 17l7 9" />
      <path d="M17 26l-5 13" />
      <path d="M31 26l5 13" />
    </svg>
  )
}

const TIMING_ICONS = {
  constant:          <ClockIcon />,
  comes_and_goes:    <WaveIcon />,
  only_when_moving:  <WalkIcon />,
}

// --- Arrow helpers ---

function HouseIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11l8-6.5 8 6.5V20H4z" />
    </svg>
  )
}

function BackArrow() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}

function NextArrow() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

// --- Screen shell ---

function ScreenShell({ step, aloudText, children }) {
  return (
    <div className="min-h-screen bg-paper font-easy flex flex-col pt-[52px] px-6 pb-7">
      <div className="flex items-center justify-between">
        <Link to="/me"
          className="size-10 flex items-center justify-center rounded-full border-2 border-ink text-ink shrink-0">
          <HouseIcon />
          <span className="sr-only">Home</span>
        </Link>
        {step != null ? <ProgressDots step={step} total={4} /> : <div />}
        <ReadAloudButton text={aloudText} />
      </div>
      {children}
    </div>
  )
}

// --- Step 1: Where ---

function WhereScreen({ value, onChange, onBack, onNext, save }) {
  return (
    <ScreenShell step={1} aloudText="Where does it hurt? Tap the place.">
      <h1 className="text-[32px] font-bold leading-[1.2] mt-[22px]">Where does it hurt?</h1>
      <p className="mt-[6px] text-[19px] leading-[1.35]">Tap the place.</p>
      <div role="group" aria-label="Body parts" className="mt-5 grid grid-cols-2 gap-[14px]">
        {LOCATIONS.map((o) => {
          const Icon = LOCATION_ICONS[o.value]
          return (
            <ChoiceTile
              key={o.value}
              icon={<Icon />}
              label={o.label}
              selected={value === o.value}
              onClick={() => onChange(o.value)}
            />
          )
        })}
      </div>
      <div className="flex-1" />
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          <BackArrow /> Go back
        </Button>
        <Button variant="primary" className="flex-[1.4]" onClick={onNext}
          disabled={!value} aria-disabled={!value}>
          {save ? 'Save' : <> Next <NextArrow /> </>}
        </Button>
      </div>
    </ScreenShell>
  )
}

// --- Step 2: Feel ---

function FeelScreen({ value, onChange, onBack, onNext, save }) {
  return (
    <ScreenShell step={2} aloudText="What does it feel like? Tap a picture.">
      <h1 className="text-[32px] font-bold leading-[1.2] mt-[22px]">What does it feel like?</h1>
      <p className="mt-[6px] text-[19px] leading-[1.35]">Tap a picture.</p>
      <div role="group" aria-label="How the pain feels" className="mt-5 grid grid-cols-2 gap-[14px]">
        {QUALITIES.map((o) => (
          <ChoiceTile
            key={o.value}
            icon={<QualityIcon value={o.value} className="w-[58px] h-[58px]" />}
            label={o.label}
            selected={value === o.value}
            onClick={() => onChange(o.value)}
          />
        ))}
      </div>
      <div className="flex-1" />
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          <BackArrow /> Go back
        </Button>
        <Button variant="primary" className="flex-[1.4]" onClick={onNext}
          disabled={!value} aria-disabled={!value}>
          {save ? 'Save' : <> Next <NextArrow /> </>}
        </Button>
      </div>
    </ScreenShell>
  )
}

// --- Step 3: How bad ---

function HowBadScreen({ value, onChange, onBack, onNext, location, save }) {
  const subtitle = location === 'whole_body'
    ? 'All over your body. Tap one.'
    : `Your ${labelFor(LOCATIONS, location).toLowerCase()}. Tap one.`
  return (
    <ScreenShell step={3} aloudText={`How much does it hurt? ${subtitle}`}>
      <h1 className="text-[30px] font-bold leading-[1.2] mt-[22px]">How much does it hurt?</h1>
      <p className="mt-[6px] text-[19px] leading-[1.35]">{subtitle}</p>
      <div role="group" aria-label="How bad the pain is" className="mt-[18px] flex flex-col gap-3">
        {INTENSITIES.map((o) => (
          <PainLevelRow
            key={o.value}
            level={o.value}
            selected={value === o.value}
            onClick={() => onChange(o.value)}
          />
        ))}
      </div>
      <div className="flex-1" />
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          <BackArrow /> Go back
        </Button>
        <Button variant="primary" className="flex-[1.4]" onClick={onNext}
          disabled={!value} aria-disabled={!value}>
          {save ? 'Save' : <> Next <NextArrow /> </>}
        </Button>
      </div>
    </ScreenShell>
  )
}

// --- Step 4: Timing ---

function TimingScreen({ value, onChange, onBack, onNext, save }) {
  return (
    <ScreenShell step={4} aloudText="When does it hurt? Tap one.">
      <h1 className="text-[32px] font-bold leading-[1.2] mt-[22px]">When does it hurt?</h1>
      <p className="mt-[6px] text-[19px] leading-[1.35]">Tap one.</p>
      <div role="group" aria-label="When the pain happens" className="mt-5 grid grid-cols-2 gap-[14px]">
        {TIMINGS.map((o) => (
          <ChoiceTile
            key={o.value}
            icon={TIMING_ICONS[o.value]}
            label={o.label}
            selected={value === o.value}
            onClick={() => onChange(o.value)}
          />
        ))}
      </div>
      <div className="flex-1" />
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          <BackArrow /> Go back
        </Button>
        <Button variant="primary" className="flex-[1.4]" onClick={onNext}
          disabled={!value} aria-disabled={!value}>
          {save ? 'Save' : <> Next <NextArrow /> </>}
        </Button>
      </div>
    </ScreenShell>
  )
}

// --- Step 5: Confirm / result ---

function ConfirmScreen({ answers, saved, sending, apiError, onEdit, onBack, onDone, onRestart, onFinish }) {
  const { location, quality, intensity, timing } = answers

  if (saved) {
    return (
      <ScreenShell step={null} aloudText="Thank you! We saved your answer.">
        <div className="flex flex-col items-center justify-center flex-1 gap-6 mt-10">
          <span
            aria-hidden="true"
            className="size-[80px] rounded-full bg-ink flex items-center justify-center"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              className="text-paper">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h1 className="text-[32px] font-bold text-center">Thank you!</h1>
          <p className="text-[19px] leading-[1.35] text-center">We saved your answer.</p>
        </div>
        <div className="flex flex-col gap-3">
          <Button variant="primary" className="w-full" onClick={onRestart}>
            Tell about another place
          </Button>
          <Button variant="secondary" className="w-full" onClick={onFinish}>
            Finish
          </Button>
        </div>
      </ScreenShell>
    )
  }

  const summary = [
    { q: 'It hurts in', v: labelFor(LOCATIONS,   location),  s: 1 },
    { q: 'It feels',    v: labelFor(QUALITIES,   quality),   s: 2 },
    { q: 'It is',       v: labelFor(INTENSITIES, intensity), s: 3 },
    { q: 'It happens',  v: labelFor(TIMINGS,     timing),    s: 4 },
  ]

  return (
    <ScreenShell step={null} aloudText="Is this right? Check your answers then press Done.">
      <h1 className="text-[32px] font-bold leading-[1.2] mt-[22px]">Is this right?</h1>
      <div className="mt-5 flex flex-col gap-3 flex-1">
        {summary.map(({ q, v, s }) => (
          <button
            key={s}
            type="button"
            onClick={() => onEdit(s)}
            aria-label={`${q}: ${v}. Tap to change.`}
            className="flex items-center justify-between rounded-[22px] border-2 border-ink bg-paper-light px-5 py-4 text-left cursor-pointer"
          >
            <span>
              <span className="block text-[17px] text-ink-muted">{q}</span>
              <span className="block text-[24px] font-bold">{v}</span>
            </span>
            <span aria-hidden="true" className="text-[17px] font-semibold underline shrink-0 ml-3">
              Change
            </span>
          </button>
        ))}
      </div>

      {apiError && (
        <p role="alert" className="mt-3 text-[17px] text-oxblood text-center">
          Something went wrong. Please try again.
        </p>
      )}

      <div className="mt-4 flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onBack}>
          <BackArrow /> Go back
        </Button>
        <Button
          variant="primary"
          className={`flex-[1.4] ${sending ? 'opacity-50' : ''}`}
          onClick={sending ? undefined : onDone}
          aria-disabled={sending}
        >
          {sending ? 'Sending…' : apiError ? 'Try again' : 'Done'}
          {!sending && <NextArrow />}
        </Button>
      </div>
    </ScreenShell>
  )
}

// --- Root ---

export default function PainBoard() {
  const navigate = useNavigate()
  const [step,      setStep]      = useState(1)
  const [location,  setLocation]  = useState(null)
  const [quality,   setQuality]   = useState(null)
  const [intensity, setIntensity] = useState(null)
  const [timing,    setTiming]    = useState(null)
  const [sending,   setSending]   = useState(false)
  const [saved,     setSaved]     = useState(null)
  const [apiError,  setApiError]  = useState(false)
  const [editing,   setEditing]   = useState(false)

  const pick = (setter) => (value) => setter(value)

  const goEdit = (s) => { setEditing(true); setStep(s) }

  const restart = () => {
    setLocation(null); setQuality(null); setIntensity(null); setTiming(null)
    setSaved(null); setApiError(false); setStep(1); setEditing(false)
  }

  const done = async () => {
    setSending(true)
    setApiError(false)
    try {
      const data = await apiPost('/api/pain', {
        profile_id: 1,
        location, quality, intensity, timing,
        reported_by: 'individual',
      })
      setSaved(data)
    } catch {
      setApiError(true)
    } finally {
      setSending(false)
    }
  }

  const toConfirm = () => setStep(5)

  if (step === 1) return (
    <WhereScreen value={location} onChange={pick(setLocation)}
      onBack={editing ? toConfirm : () => navigate('/')}
      onNext={editing ? toConfirm : () => setStep(2)}
      save={editing} />
  )
  if (step === 2) return (
    <FeelScreen value={quality} onChange={pick(setQuality)}
      onBack={editing ? toConfirm : () => setStep(1)}
      onNext={editing ? toConfirm : () => setStep(3)}
      save={editing} />
  )
  if (step === 3) return (
    <HowBadScreen value={intensity} onChange={pick(setIntensity)}
      onBack={editing ? toConfirm : () => setStep(2)}
      onNext={editing ? toConfirm : () => setStep(4)}
      location={location} save={editing} />
  )
  if (step === 4) return (
    <TimingScreen value={timing} onChange={pick(setTiming)}
      onBack={editing ? toConfirm : () => setStep(3)}
      onNext={toConfirm}
      save={editing} />
  )
  return (
    <ConfirmScreen
      answers={{ location, quality, intensity, timing }}
      saved={saved} sending={sending} apiError={apiError}
      onEdit={goEdit} onBack={() => setStep(4)} onDone={done}
      onRestart={restart} onFinish={() => navigate('/me')}
    />
  )
}
