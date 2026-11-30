import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apiPost } from '../../lib/api';

const LEVELS = [
  { value: 'simple', label: 'Simple' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'standard', label: 'Standard' },
];

export default function AskAboutPain() {
  const [question, setQuestion] = useState('');
  const [level, setLevel] = useState('simple');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await apiPost('/api/ai/phrase-down', {
        question: question.trim(),
        reading_level: level,
      });
      setResult(data);
    } catch {
      setError('Could not simplify the question. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const hints = result?.pictograph_hints ?? [];

  return (
    <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-mustard opacity-[0.18]" />

      <div className="relative px-[22px] pt-[52px] pb-10 max-w-xl">
        <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
          ← Back
        </Link>

        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted block mt-[10px]">
          Ask about pain
        </span>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-2">
          How to ask about pain
        </h1>
        <p className="mt-2 text-[14.5px] text-ink-muted leading-[1.5]">
          Type a question and we'll turn it into simple words.
        </p>

        <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
              Your question
            </span>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Are you in pain?"
              className="rounded-[14px] border border-ink/14 bg-paper-light py-3 px-4 text-[15px] focus:outline-none focus:ring-2 focus:ring-slate"
            />
          </label>

          {LEVELS.length > 1 && (
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
                Reading level
              </span>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="rounded-[14px] border border-ink/14 bg-paper-light py-3 px-4 text-[15px] focus:outline-none focus:ring-2 focus:ring-slate"
              >
                {LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>{l.label}</option>
                ))}
              </select>
            </label>
          )}

          <button
            disabled={loading}
            className="h-12 rounded-full bg-ink text-paper-light text-[16px] font-medium disabled:opacity-50"
          >
            {loading ? 'Simplifying…' : 'Make it simpler'}
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-4 text-oxblood text-[14.5px]">{error}</p>
        )}

        {result && (
          <div
            aria-live="polite"
            className="mt-6 rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-3"
          >
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
              Simple question
            </span>
            <p className="text-[19px] font-medium leading-[1.3]">{result.simple_question}</p>

            {hints.length > 0 && (
              <>
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
                  Pictograph hints
                </span>
                <ul className="flex flex-wrap gap-2">
                  {hints.map((h) => (
                    <li key={h} className="rounded-full bg-paper-warm px-3 py-1 text-[14px]">{h}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
