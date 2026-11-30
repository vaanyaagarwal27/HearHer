import { useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import ReadAloudButton from '../../components/ui/ReadAloudButton';
import { GUIDES, LEVELS } from './guidesContent';

const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window;

export default function Guides() {
  const [guideId, setGuideId] = useState(GUIDES[0].id);
  const [level, setLevel] = useState('simple');

  const guide = GUIDES.find((g) => g.id === guideId);
  const paragraphs = guide.levels[level];

  // Stop any speech when the guide or level changes.
  useEffect(() => {
    if (speechSupported) window.speechSynthesis.cancel();
  }, [guideId, level]);

  return (
    <section className="py-4">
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
              g.id === guideId
                ? 'bg-ink text-paper font-semibold'
                : 'border-2 border-ink bg-paper-light text-ink'
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm font-medium">Reading level</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {LEVELS.map((l) => (
          <Button
            key={l.id}
            variant={l.id === level ? 'primary' : 'secondary'}
            aria-pressed={l.id === level}
            onClick={() => setLevel(l.id)}
            className="h-12! px-2 text-base!"
          >
            {l.label}
          </Button>
        ))}
      </div>

      <article className="mt-5 rounded-[26px] border-2 border-ink bg-paper-light p-5">
        <h3 className="text-xl font-semibold">{guide.title}</h3>
        <div className={`mt-3 space-y-3 ${level === 'simple' ? 'text-xl leading-relaxed' : 'text-base'}`}>
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-5">
          <ReadAloudButton text={`${guide.title}. ${paragraphs.join(' ')}`} />
          {!speechSupported && (
            <p className="mt-2 text-sm text-gray-600">Read aloud isn't supported in this browser.</p>
          )}
        </div>
      </article>
    </section>
  );
}