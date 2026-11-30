import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BodyMap, MiniBody } from './BodyMap'
import { PainFace, LevelBars } from './Faces'
import { INTENSITIES, LOCATIONS, QUALITIES, labelFor } from './painOptions'
import { QualityIcon } from './QualityIcons'
import { CheckBadge, ChoiceTile, NextButton, Screen, focusRing } from './ui'

function LocationButton({ option, selected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(option.value)}
      className={[
        'relative flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1 text-center text-lg leading-tight font-bold text-slate-900 cursor-pointer sm:flex-row sm:gap-2 sm:pr-6 sm:text-left sm:text-xl',
        selected
          ? 'border-[6px] border-slate-900 bg-violet-100'
          : 'border-2 border-slate-400 bg-white hover:border-slate-700',
        focusRing,
      ].join(' ')}
    >
      {selected && <CheckBadge className="h-8! w-8! -top-3! -right-2!" />}
      <MiniBody region={option.value} className="h-10 w-7 shrink-0 sm:h-12 sm:w-8" />
      <span>{option.label}</span>
    </button>
  )
}

function WhereScreen({ value, onChange, onBack, onNext }) {
  return (
    <Screen
      step={1}
      title="Where does it hurt?"
      onBack={onBack}
      hint={value ? null : 'Tap the body, or a word.'}
      footer={<NextButton onClick={onNext} disabled={!value} />}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-center md:gap-8">
        <div className="flex min-h-0 flex-1 items-center justify-center md:h-full">
          <BodyMap selected={value} onSelect={onChange} />
        </div>
        <div
          role="group"
          aria-label="Body parts"
          className="grid shrink-0 grid-cols-3 gap-3 md:w-80 md:grid-cols-1 lg:w-96 lg:grid-cols-2"
        >
          {LOCATIONS.map((o) => (
            <LocationButton key={o.value} option={o} selected={value === o.value} onSelect={onChange} />
          ))}
        </div>
      </div>
    </Screen>
  )
}

function FeelScreen({ value, onChange, onBack, onNext }) {
  return (
    <Screen
      step={2}
      title="What does it feel like?"
      onBack={onBack}
      hint={value ? null : 'Tap a picture.'}
      footer={<NextButton onClick={onNext} disabled={!value} />}
    >
      <div
        role="group"
        aria-label="How the pain feels"
        className="grid min-h-0 flex-1 grid-cols-2 content-center gap-4 p-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6"
      >
        {QUALITIES.map((o, i) => (
          <ChoiceTile
            key={o.value}
            selected={value === o.value}
            onSelect={() => onChange(o.value)}
            icon={<QualityIcon value={o.value} className="h-16 w-16 text-slate-900 sm:h-24 sm:w-24 lg:h-32 lg:w-32" />}
            label={o.label}
            className={`${i === QUALITIES.length - 1 ? 'col-span-2 sm:col-span-1' : ''} lg:min-h-[260px]`}
          />
        ))}
      </div>
    </Screen>
  )
}

function HowBadScreen({ value, onChange, onBack, onNext }) {
  return (
    <Screen
      step={3}
      title="How bad is it?"
      onBack={onBack}
      hint={value ? null : 'Tap a face.'}
      footer={<NextButton onClick={onNext} disabled={!value} />}
    >
      <div
        role="group"
        aria-label="How bad the pain is"
        className="grid min-h-0 flex-1 grid-cols-1 content-center gap-4 p-2 sm:grid-cols-3 sm:gap-6"
      >
        {INTENSITIES.map((o) => (
          <ChoiceTile
            key={o.value}
            selected={value === o.value}
            onSelect={() => onChange(o.value)}
            tone={o.tile}
            icon={<PainFace level={o.value} className="h-20 w-20 sm:h-32 sm:w-32 lg:h-40 lg:w-40" />}
            label={o.label}
            sublabel={
              <span className="flex flex-col items-center gap-1">
                <LevelBars level={o.value} className="h-7 w-[4.5rem]" />
                {o.sublabel}
              </span>
            }
            className="flex-row! justify-start! gap-6! px-6! sm:flex-col! sm:justify-center! sm:min-h-[300px]"
          />
        ))}
      </div>
    </Screen>
  )
}

function SummaryCard({ question, picture, word, extra, onChange, tone = 'bg-white' }) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-label={`${question} ${word}. Tap to change.`}
      className={`flex min-h-20 flex-row items-center gap-3 rounded-3xl border-2 border-slate-700 px-3 py-2 text-left cursor-pointer hover:border-slate-900 sm:min-h-[120px] sm:flex-col sm:justify-center sm:gap-2 sm:p-4 sm:text-center ${tone} ${focusRing}`}
    >
      <span className="flex shrink-0 items-center justify-center" aria-hidden="true">
        {picture}
      </span>
      <span className="flex flex-1 flex-col sm:flex-none sm:items-center">
        <span className="text-base font-semibold text-slate-800">{question}</span>
        <span className="text-xl font-extrabold text-slate-900 sm:text-2xl">{word}</span>
        {extra}
      </span>
      <span className="inline-flex items-center gap-1 text-lg font-bold text-slate-900 underline underline-offset-4">
        <PencilIcon /> Change
      </span>
    </button>
  )
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <path d="M13.5 6.5l4 4" />
    </svg>
  )
}

function ActionButton({ onClick, primary, disabled, icon, children }) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      aria-disabled={disabled || undefined}
      className={[
        'flex min-h-14 min-w-[140px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 px-4 text-xl font-bold sm:flex-none',
        primary
          ? disabled
            ? 'cursor-default border-slate-900 bg-white text-slate-900'
            : 'cursor-pointer border-slate-900 bg-slate-900 text-white hover:bg-slate-700'
          : 'cursor-pointer border-slate-700 bg-white text-slate-900 hover:bg-slate-100',
        focusRing,
      ].join(' ')}
    >
      {icon}
      {children}
    </button>
  )
}

function ConfirmScreen({ answers, sent, onEdit, onBack, onDone, onRestart }) {
  const { location, quality, intensity } = answers
  const intensityOpt = INTENSITIES.find((o) => o.value === intensity)
  return (
    <Screen
      title={sent ? 'Thank you!' : 'Is this right?'}
      onBack={onBack}
      hint={sent ? 'We got your answer.' : null}
      footer={
        <>
          <ActionButton
            onClick={onRestart}
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4v6h6" />
                <path d="M4.5 10A8 8 0 1 1 6 17" />
              </svg>
            }
          >
            Start again
          </ActionButton>
          <ActionButton
            primary
            disabled={sent}
            onClick={onDone}
            icon={
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            }
          >
            {sent ? 'Sent' : 'Done'}
          </ActionButton>
        </>
      }
    >
      <div className="grid min-h-0 flex-1 grid-cols-1 content-center gap-4 p-2 sm:grid-cols-3 sm:gap-6">
        <SummaryCard
          question="It hurts in:"
          word={labelFor(LOCATIONS, location)}
          picture={<MiniBody region={location} className="h-16 w-10 sm:h-44 sm:w-28" />}
          onChange={() => onEdit(1)}
        />
        <SummaryCard
          question="It feels:"
          word={labelFor(QUALITIES, quality)}
          picture={<QualityIcon value={quality} className="h-14 w-14 text-slate-900 sm:h-36 sm:w-36" />}
          onChange={() => onEdit(2)}
        />
        <SummaryCard
          question="It is:"
          word={intensityOpt?.label}
          tone={intensityOpt?.tile}
          picture={<PainFace level={intensity} className="h-14 w-14 sm:h-36 sm:w-36" />}
          extra={<LevelBars level={intensity} className="h-6 w-16 sm:h-7 sm:w-[4.5rem]" />}
          onChange={() => onEdit(3)}
        />
      </div>
    </Screen>
  )
}

export default function PainBoard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [location, setLocation] = useState(null)
  const [quality, setQuality] = useState(null)
  const [intensity, setIntensity] = useState(null)
  const [sent, setSent] = useState(false)

  // Any change to an answer means the current report has not been sent yet.
  const pick = (setter) => (value) => {
    setter(value)
    setSent(false)
  }

  const restart = () => {
    setLocation(null)
    setQuality(null)
    setIntensity(null)
    setSent(false)
    setStep(1)
  }

  const done = () => {
    const entry = {
      location,
      quality,
      intensity,
      timing: 'comes_and_goes',
      reported_by: 'individual',
      timestamp: new Date().toISOString(),
    }
    // TODO: replace with POST /api/pain once the backend is wired up.
    console.log(entry)
    setSent(true)
  }

  if (step === 1) {
    return (
      <WhereScreen
        value={location}
        onChange={pick(setLocation)}
        onBack={() => navigate('/')}
        onNext={() => setStep(2)}
      />
    )
  }

  if (step === 2) {
    return (
      <FeelScreen
        value={quality}
        onChange={pick(setQuality)}
        onBack={() => setStep(1)}
        onNext={() => setStep(3)}
      />
    )
  }

  if (step === 3) {
    return (
      <HowBadScreen
        value={intensity}
        onChange={pick(setIntensity)}
        onBack={() => setStep(2)}
        onNext={() => setStep(4)}
      />
    )
  }

  return (
    <ConfirmScreen
      answers={{ location, quality, intensity }}
      sent={sent}
      onEdit={setStep}
      onBack={() => setStep(3)}
      onDone={done}
      onRestart={restart}
    />
  )
}
