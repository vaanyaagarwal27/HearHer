import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet } from '../../lib/api';
import ReadAloudButton from '../../components/ui/ReadAloudButton';

function BookIcon({ size = 64, className = '' }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      <rect x="8" y="6" width="32" height="38" rx="4" />
      <path d="M15 16h18M15 24h18M15 32h10" />
    </svg>
  )
}

function ArrowLeftIcon() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

function StoryReader({ story, onClose }) {
  const [pageIdx, setPageIdx] = useState(0)
  const pages = story.pages
  const isFirst = pageIdx === 0
  const isLast = pageIdx === pages.length - 1
  const page = pages[pageIdx]

  const goNext = () => {
    window.speechSynthesis.cancel()
    if (isLast) { onClose(); return }
    setPageIdx(i => i + 1)
  }
  const goPrev = () => {
    window.speechSynthesis.cancel()
    setPageIdx(i => Math.max(0, i - 1))
  }

  useEffect(() => {
    if (!story) return
    const handler = (e) => {
      if (e.key === 'ArrowLeft') { window.speechSynthesis.cancel(); setPageIdx(i => Math.max(0, i - 1)) }
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [pageIdx, isLast])

  return (
    <div className="relative min-h-screen bg-paper font-easy overflow-hidden flex flex-col">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-mustard opacity-[0.22]" />

      <div className="relative flex-1 flex flex-col px-6 pt-[52px] pb-6 gap-5">
        <div className="flex items-center justify-between">
          <Link
            to="/me"
            className="text-[18px] font-bold underline py-2 inline-block"
            onClick={() => window.speechSynthesis.cancel()}
          >
            <span className="sr-only">Home</span>
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11l8-6.5 8 6.5V20H4z" />
            </svg>
          </Link>
          <ReadAloudButton key={pageIdx} text={page.text} />
        </div>

        <h1 className="text-[24px] font-bold leading-[1.2]">{story.title}</h1>

        <div className="flex-1 flex items-center justify-center">
          <p className="text-[32px] font-bold leading-[1.4] text-center">{page.text}</p>
        </div>

        <p className="text-[18px] text-ink-muted text-center font-bold">
          Page {pageIdx + 1} of {pages.length}
        </p>
      </div>

      <div className="relative px-6 pb-8 flex gap-4">
        <button
          onClick={goPrev}
          disabled={isFirst}
          aria-label="Back"
          className={`h-16 flex-1 rounded-full border-2 border-ink flex items-center justify-center gap-2 text-[20px] font-bold ${isFirst ? 'opacity-30' : ''}`}
        >
          <ArrowLeftIcon />
          <span>Back</span>
        </button>
        <button
          onClick={goNext}
          aria-label={isLast ? 'Finish' : 'Next'}
          className="h-16 flex-1 rounded-full bg-ink text-paper-light flex items-center justify-center gap-2 text-[20px] font-bold"
        >
          <span>{isLast ? 'Finish' : 'Next'}</span>
          {!isLast && <ArrowRightIcon />}
        </button>
      </div>
    </div>
  )
}

export default function SelfStories() {
  const [stories, setStories] = useState(null)
  const [story, setStory] = useState(null)

  useEffect(() => {
    apiGet('/api/stories')
      .then(setStories)
      .catch(() => setStories([]))
  }, [])

  const openStory = (s) => {
    window.speechSynthesis.cancel()
    setStory(s)
  }

  if (story) {
    return <StoryReader story={story} onClose={() => { setStory(null) }} />
  }

  return (
    <div className="relative min-h-screen bg-paper font-easy overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-mustard opacity-[0.22]" />

      <div className="relative px-6 pt-[52px] pb-10 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <Link to="/me" className="text-[18px] font-bold underline py-2 inline-block">
            ← Back
          </Link>
          <ReadAloudButton text={
            stories === null ? 'Loading stories.' :
            stories.length === 0 ? 'My stories. No stories yet. Ask your helper to make one.' :
            `My stories. ${stories.length} ${stories.length === 1 ? 'story' : 'stories'}.`
          } />
        </div>

        <h1 className="text-[34px] font-bold leading-[1.15]">My stories</h1>

        {stories === null && (
          <p className="text-[22px] font-bold text-ink-muted mt-4">Loading…</p>
        )}

        {stories !== null && stories.length === 0 && (
          <div className="mt-4 rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[22px] flex flex-col items-center gap-4 text-center">
            <BookIcon className="text-ink-muted" />
            <p className="text-[22px] font-bold leading-[1.3]">No stories yet.</p>
            <p className="text-[20px] leading-[1.4] text-ink-muted">Ask your helper to make one.</p>
          </div>
        )}

        {stories !== null && stories.length > 0 && (
          <div className="flex flex-col gap-3">
            {stories.map((s) => (
              <button
                key={s.id}
                onClick={() => openStory(s)}
                className="flex items-center gap-4 min-h-[80px] rounded-[22px] border-2 border-ink/20 bg-paper-light px-5 py-4 text-left"
              >
                <BookIcon size={40} className="text-ink-muted shrink-0" />
                <div className="flex flex-col gap-1">
                  <span className="text-[20px] font-bold leading-[1.3]">{s.title}</span>
                  {s.profile_name && (
                    <span className="text-[15px] text-ink-muted">{s.profile_name}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
