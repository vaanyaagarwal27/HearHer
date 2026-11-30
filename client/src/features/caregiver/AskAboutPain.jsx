import { useState } from 'react';
import { apiPost } from '../../lib/api';
import Button from '../../components/ui/Button';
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
    } catch (err) {
      setError('Could not simplify the question. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  const hints = result?.pictograph_hints ?? [];

  return (
    <section className="mx-auto max-w-xl p-4">
      <h2 className="text-2xl font-bold">How to ask about pain</h2>
      <p className="mt-1 text-sm text-gray-600">
        Type a question and we'll turn it into simple words.
      </p>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <label className="block">
          <span className="font-medium">Your question</span>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Are you in pain?"
            className="mt-1 w-full rounded-lg border p-3"
          />
        </label>
        {LEVELS.length > 1 && (
          <label className="block">
            <span className="font-medium">Reading level</span>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="mt-1 w-full rounded-lg border p-3"
            >
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </label>
        )}
        <button
          disabled={loading}
          className="min-h-12 rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Simplifying…' : 'Make it simpler'}
        </button>
      </form>

      {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}

      {result && (
        <div aria-live="polite" className="mt-6 rounded-xl border bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-600">Simple question</h3>
          <p className="mt-1 text-xl font-semibold">{result.simple_question}</p>
          {hints.length > 0 && (
            <>
              <h3 className="mt-4 text-sm font-semibold text-gray-600">Pictograph hints</h3>
              <ul className="mt-1 flex flex-wrap gap-2">
                {hints.map((h) => (
                  <li key={h} className="rounded-full bg-purple-100 px-3 py-1 text-sm">{h}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}

