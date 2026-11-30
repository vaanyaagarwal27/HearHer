import { useEffect, useState } from 'react';
import { GUIDES, LEVELS } from './guidesContent';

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

  // Stop speaking when the guide or level changes, and when leaving the page.
  useEffect(() => {
    stop();
    return stop;
  }, [guideId, level]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSpeak = () => {
    if (!speechSupported) return;
    if (speaking) {
      stop();
      return;
    }
    const u = new SpeechSynthesisUtterance(`${guide.title}. ${paragraphs.join(' ')}`);
    u.lang = 'en-US';
    u.rate = level === 'simple' ? 0.85 : 1;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  return (
    <section className="mx-auto max-w-2xl p-4">
      <h2 className="text-2xl font-bold">Guides</h2>
      <p className="mt-1 text-sm text-gray-700">
  This is a starting point, not medical advice. A doctor, nurse or occupational therapist can help with personal needs and comfort.
</p>
      <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Guides">
        {GUIDES.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={g.id === guideId}
            onClick={() => setGuideId(g.id)}
            className={`rounded-full px-4 py-2 text-sm ${
              g.id === guideId ? 'bg-purple-700 text-white' : 'border'
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">Reading level:</span>
        {LEVELS.map((l) => (
          <button
            key={l.id}
            aria-pressed={l.id === level}
            onClick={() => setLevel(l.id)}
            className={`rounded-lg px-3 py-1 text-sm ${
              l.id === level ? 'bg-purple-100 font-semibold ring-2 ring-purple-600' : 'border'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <article className="mt-5 rounded-xl border bg-white p-5">
        <h3 className="text-xl font-semibold">{guide.title}</h3>
        <div className={`mt-3 space-y-3 ${level === 'simple' ? 'text-xl leading-relaxed' : 'text-base'}`}>
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {speechSupported ? (
          <button
            onClick={toggleSpeak}
            className="mt-5 min-h-12 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white"
          >
            {speaking ? '■ Stop' : '🔊 Read aloud'}
          </button>
        ) : (
          <p className="mt-4 text-sm text-gray-600">Read aloud isn't supported in this browser.</p>
        )}
      </article>
    </section>
  );
}