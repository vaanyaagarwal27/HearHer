import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { apiPost } from '../../lib/api';

// --- Icons ---

function DropletIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.5 7.5 6 11.5 6 15a6 6 0 0 0 12 0c0-3.5-2.5-7.5-6-13z" />
    </svg>
  )
}

function SwapIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14M15 4l4 4-4 4" />
      <path d="M19 16H5M9 12l-4 4 4 4" />
    </svg>
  )
}

function SchoolIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21V9l9-7 9 7v12H3z" />
      <path d="M9 21v-6h6v6" />
    </svg>
  )
}

function TalkIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v12H9l-5 4z" />
      <path d="M8 10h8M8 7h5" />
    </svg>
  )
}

function DoctorIcon() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

// --- Data ---

const TOPICS = [
  { value: 'first_period',           label: 'First period',           Icon: DropletIcon },
  { value: 'changing_a_pad',         label: 'Changing a pad',         Icon: SwapIcon    },
  { value: 'tummy_hurts_at_school',  label: 'Tummy hurts at school',  Icon: SchoolIcon  },
  { value: 'telling_someone_i_hurt', label: 'Telling someone I hurt', Icon: TalkIcon    },
  { value: 'going_to_the_doctor',    label: 'Going to the doctor',    Icon: DoctorIcon  },
]

const LEVELS = [
  { value: 'simple',   label: 'Simple'   },
  { value: 'moderate', label: 'Moderate' },
  { value: 'standard', label: 'Standard' },
]

// --- Page card (editable) ---

function PageCard({ page, index, onChange }) {
  return (
    <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-2">
      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
        Page {index + 1}
      </span>
      <textarea
        value={page.text}
        onChange={(e) => onChange(index, e.target.value)}
        rows={2}
        className="rounded-[12px] border border-ink/14 bg-paper-light py-2 px-3 text-[16px] leading-[1.5] w-full resize-none focus:outline-none focus:ring-2 focus:ring-slate"
      />
      <p className="text-[12px] text-ink-muted leading-[1.4]">
        <span className="font-mono text-[10px] uppercase tracking-[.1em] mr-1">image</span>
        {page.image_hint}
      </p>
    </div>
  )
}

// --- Main component ---

export default function StoryMaker() {
  const [phase,   setPhase]   = useState('form')   // 'form' | 'story' | 'saved'
  const [name,    setName]    = useState('')
  const [level,   setLevel]   = useState('simple')
  const [topic,   setTopic]   = useState(null)
  const [title,   setTitle]   = useState('')
  const [pages,   setPages]   = useState([])
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [saving,  setSaving]  = useState(false)

  const generate = async () => {
    if (!name.trim() || !topic || loading) return
    setLoading(true)
    setError('')
    try {
      const data = await apiPost('/api/ai/story', {
        profile: { name: name.trim(), comprehension_level: level },
        topic,
      })
      setTitle(data.title)
      setPages(data.pages.map((p) => ({ ...p })))
      setPhase('story')
    } catch {
      setError('Could not generate story. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  const updatePage = (i, text) => {
    setPages((prev) => prev.map((p, idx) => (idx === i ? { ...p, text } : p)))
  }

  const save = async () => {
    if (saving) return
    setSaving(true)
    setError('')
    try {
      await apiPost('/api/stories', {
        profile_name: name.trim(),
        topic,
        title,
        pages,
      })
      setPhase('saved')
    } catch {
      setError('Could not save story.')
    } finally {
      setSaving(false)
    }
  }

  const reset = () => {
    setPhase('form')
    setName('')
    setTopic(null)
    setTitle('')
    setPages([])
    setError('')
  }

  // ── Saved ─────────────────────────────────────────────────────────────────
  if (phase === 'saved') {
    const printPortal = createPortal(
      <>
        <style>{`
          #hearher-print { display: none; }
          @media print {
            #root { display: none !important; }
            #hearher-print { display: block !important; }
          }
        `}</style>
        <div id="hearher-print">
          {/* Title page */}
          <div style={{ pageBreakAfter: 'always', breakAfter: 'page', fontFamily: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", Arial, sans-serif', padding: '80px 60px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <p style={{ fontSize: '14pt', color: '#888', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Social story · {name}</p>
            <h1 style={{ fontSize: '42pt', fontWeight: 'bold', lineHeight: 1.1, margin: 0 }}>{title}</h1>
          </div>
          {/* Story pages */}
          {pages.map((page, i) => (
            <div key={i} style={{ pageBreakAfter: 'always', breakAfter: 'page', fontFamily: '"Atkinson Hyperlegible Next", "Atkinson Hyperlegible", Arial, sans-serif', padding: '80px 60px', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <p style={{ fontSize: '8pt', color: '#aaa', marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Page {i + 1}</p>
              <p style={{ fontSize: '36pt', fontWeight: 'bold', lineHeight: 1.4, margin: 0 }}>{page.text}</p>
            </div>
          ))}
        </div>
      </>,
      document.body
    )

    return (
      <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
        {printPortal}
        <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.3]" />
        <div className="relative px-[22px] pt-[52px] pb-10 flex flex-col gap-5">
          <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
            ← Back to caregiver
          </Link>
          <div className="flex flex-col items-center gap-4 py-8">
            <span aria-hidden="true" className="size-[72px] rounded-full bg-sage flex items-center justify-center">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                className="text-ink">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] text-center">
              Story saved!
            </h1>
            <p className="text-[15px] text-ink-muted text-center">{title}</p>
          </div>
          <button
            onClick={() => window.print()}
            className="h-12 rounded-full bg-ink text-paper-light text-[16px] font-medium flex items-center justify-center gap-2"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9V3h12v6" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print story
          </button>
          <button
            onClick={reset}
            className="h-12 rounded-full border-2 border-ink text-ink text-[16px] font-medium"
          >
            Make another story
          </button>
        </div>
      </div>
    )
  }

  // ── Story ─────────────────────────────────────────────────────────────────
  if (phase === 'story') {
    return (
      <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
        <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.2]" />
        <div className="relative px-[22px] pt-[52px] pb-10 flex flex-col gap-4">
          <button
            onClick={() => setPhase('form')}
            className="text-[15px] font-medium underline py-2 self-start"
          >
            ← Change topic
          </button>

          <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
            Social story · {name}
          </span>
          <h1 className="font-serif text-[32px] leading-[1.08] tracking-[-0.02em]">{title}</h1>
          <p className="text-[14.5px] text-ink-muted leading-[1.5]">
            Tap any page to edit the words.
          </p>

          <div className="flex flex-col gap-3">
            {pages.map((page, i) => (
              <PageCard key={i} page={page} index={i} onChange={updatePage} />
            ))}
          </div>

          {error && (
            <p role="alert" className="text-oxblood text-[14.5px]">{error}</p>
          )}

          <button
            onClick={save}
            disabled={saving}
            className={`h-12 rounded-full bg-ink text-paper-light text-[16px] font-medium mt-2 ${saving ? 'opacity-50' : ''}`}
          >
            {saving ? 'Saving…' : 'Save story'}
          </button>
        </div>
      </div>
    )
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.2]" />

      <div className="relative px-[22px] pt-[52px] pb-10 flex flex-col gap-5">
        <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
          ← Back
        </Link>

        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
          Social stories
        </span>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em]">Make a story</h1>

        {/* Name */}
        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
            Name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya"
            className="rounded-[14px] border border-ink/14 bg-paper-light py-3 px-4 text-[15px] focus:outline-none focus:ring-2 focus:ring-slate"
          />
        </label>

        {/* Reading level */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
            Reading level
          </span>
          <div className="flex gap-2">
            {LEVELS.map((l) => (
              <button
                key={l.value}
                aria-pressed={l.value === level}
                onClick={() => setLevel(l.value)}
                className={`rounded-full px-4 py-2 text-[14px] font-medium ${
                  l.value === level
                    ? 'bg-ink text-paper-light'
                    : 'border border-ink/14 bg-paper-light text-ink'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
            Topic
          </span>
          <div className="flex flex-col gap-2">
            {TOPICS.map(({ value, label, Icon }) => {
              const active = topic === value
              return (
                <button
                  key={value}
                  aria-pressed={active}
                  onClick={() => setTopic(value)}
                  className={`flex items-center gap-4 min-h-[62px] rounded-[18px] border-2 px-4 py-3 text-left ${
                    active
                      ? 'bg-ink border-ink text-paper-light'
                      : 'bg-paper-light border-ink/20 text-ink'
                  }`}
                >
                  <Icon />
                  <span className="text-[16px] font-medium">{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {error && (
          <p role="alert" className="text-oxblood text-[14.5px]">{error}</p>
        )}

        <button
          onClick={generate}
          disabled={!name.trim() || !topic || loading}
          className={`h-12 rounded-full bg-ink text-paper-light text-[16px] font-medium ${
            !name.trim() || !topic || loading ? 'opacity-50' : ''
          }`}
        >
          {loading ? 'Making story…' : 'Make story'}
        </button>
      </div>
    </div>
  )
}
