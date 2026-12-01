import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../caregiver/guidesContent';
import ReadAloudButton from '../../components/ui/ReadAloudButton';

function GuideIcon({ icon, size = 28 }) {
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

export default function SelfLearn() {
  const [guideId, setGuideId] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  const stop = () => {
    if (speechSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const guide = guideId ? GUIDES.find((g) => g.id === guideId) : null;
  const paragraphs = guide?.levels?.simple ?? [];

  const toggleSpeak = () => {
    if (!speechSupported) return;
    if (speaking) { stop(); return; }
    const u = new SpeechSynthesisUtterance(`${guide.title}. ${paragraphs.join(' ')}`);
    u.lang = 'en-US';
    u.rate = 0.85;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  if (guide) {
    return (
      <div className="relative min-h-screen bg-paper font-easy overflow-hidden">
        <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.3]" />

        <div className="relative px-6 pt-[52px] pb-10 flex flex-col gap-5">
          <button
            onClick={() => { stop(); setGuideId(null); }}
            className="text-[18px] font-bold underline py-2 inline-block self-start"
          >
            ← Back
          </button>

          <h1 className="text-[34px] font-bold leading-[1.15]">{guide.title}</h1>

          <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-4">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-[22px] leading-relaxed">{p}</p>
            ))}
            {speechSupported ? (
              <button
                onClick={toggleSpeak}
                className="mt-2 h-14 rounded-full bg-ink text-paper-light px-5 text-[18px] font-bold self-start"
              >
                {speaking ? '■ Stop' : '🔊 Read aloud'}
              </button>
            ) : (
              <p className="mt-2 text-[16px] text-ink-muted">Read aloud not supported.</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-paper font-easy overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-sage opacity-[0.3]" />

      <div className="relative px-6 pt-[52px] pb-10 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <Link to="/me" className="text-[18px] font-bold underline py-2 inline-block">
            ← Back
          </Link>
          <ReadAloudButton text="Learn about my body. Pick a topic." />
        </div>

        <h1 className="text-[34px] font-bold leading-[1.15]">Learn</h1>
        <p className="text-[20px] leading-[1.4]">Pick a topic.</p>

        <div className="flex flex-col gap-4">
          {GUIDES.map((g) => (
            <button
              key={g.id}
              onClick={() => setGuideId(g.id)}
              className="flex items-center gap-4 min-h-[100px] px-[22px] py-5 rounded-[28px] bg-sage border-2 border-ink text-ink text-left [box-shadow:0_4px_0_#101010]"
            >
              <div className="shrink-0 size-[52px] rounded-full bg-paper border-2 border-ink flex items-center justify-center">
                <GuideIcon icon={g.icon} size={28} />
              </div>
              <span className="text-[24px] font-bold leading-[1.2]">{g.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
