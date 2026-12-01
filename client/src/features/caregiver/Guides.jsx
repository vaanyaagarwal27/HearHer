import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES, LEVELS } from './guidesContent';

function GuideIcon({ icon, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      {icon.map((item, i) => {
        if (typeof item === 'string') return <path key={i} d={item} />
        if (item.R) return <rect key={i} x={item.R[0]} y={item.R[1]} width={item.R[2]} height={item.R[3]} rx={item.R[4]} />
        if (item.C) return <circle key={i} cx={item.C[0]} cy={item.C[1]} r={item.C[2]} />
        if (item.c) return <circle key={i} cx={item.c[0]} cy={item.c[1]} r={item.c[2]} fill="currentColor" stroke="none" />
        return null
      })}
    </svg>
  )
}

const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window;

export default function Guides() {
  const [guideId, setGuideId] = useState(GUIDES[0].id);
  const [level, setLevel] = useState('simple');
  const [speaking, setSpeaking] = useState(false);

  const guide = GUIDES.find((g) => g.id === guideId);
  const paragraphs = guide.levels[level];

  const stop = () => {
    if (speechSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  useEffect(() => {
    stop();
    return stop;
  }, [guideId, level]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSpeak = () => {
    if (!speechSupported) return;
    if (speaking) { stop(); return; }
    const u = new SpeechSynthesisUtterance(`${guide.title}. ${paragraphs.join(' ')}`);
    u.lang = 'en-US';
    u.rate = level === 'simple' ? 0.85 : 1;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  return (
    <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.3]" />

      <div className="relative px-[22px] pt-[52px] pb-10">
        <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
          ← Back
        </Link>

        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted block mt-[10px]">
          Easy-read guides
        </span>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-2">
          Guides
        </h1>
        <p className="mt-2 text-[14.5px] text-ink-muted leading-[1.5]">
          This is a starting point, not medical advice. A doctor, nurse or occupational therapist can help with personal needs and comfort.
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Guides">
          {GUIDES.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === guideId}
              onClick={() => setGuideId(g.id)}
              className={`flex items-center gap-[6px] rounded-full px-4 py-2 text-[14px] font-medium ${
                g.id === guideId
                  ? 'bg-ink text-paper-light'
                  : 'border border-ink/14 bg-paper-light text-ink'
              }`}
            >
              <GuideIcon icon={g.icon} size={16} />
              {g.title}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
            Reading level:
          </span>
          {LEVELS.map((l) => (
            <button
              key={l.id}
              aria-pressed={l.id === level}
              onClick={() => setLevel(l.id)}
              className={`rounded-full px-3 py-1 text-[14px] ${
                l.id === level
                  ? 'bg-mustard text-ink font-semibold'
                  : 'border border-ink/14 bg-paper-light text-ink font-medium'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
          <h2 className="font-serif text-[22px] leading-[1.2]">{guide.title}</h2>
          <div className={`mt-3 flex flex-col gap-3 ${level === 'simple' ? 'text-[19px] leading-relaxed' : 'text-[14.5px] leading-[1.5]'}`}>
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {speechSupported ? (
            <button
              onClick={toggleSpeak}
              className="mt-5 h-12 rounded-full bg-ink text-paper-light px-5 text-[16px] font-medium"
            >
              {speaking ? '■ Stop' : '🔊 Read aloud'}
            </button>
          ) : (
            <p className="mt-4 text-[14px] text-ink-muted">Read aloud isn't supported in this browser.</p>
          )}
        </div>
      </div>
    </div>
  );
}
