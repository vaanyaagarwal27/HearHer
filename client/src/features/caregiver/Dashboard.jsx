import { useState } from 'react';
import ProductMatcher from './ProductMatcher';
import AskAboutPain from './AskAboutPain';
import Guides from './Guides';

const PLACEHOLDER_LOG = [
  { date: 'Mon', severity: 'moderate', note: 'Tummy ache after lunch' },
  { date: 'Tue', severity: 'severe', note: 'Stayed in bed' },
  { date: 'Wed', severity: 'mild', note: 'Better with warm water bottle' },
];

function PainLogPlaceholder() {
  return (
    <section className="mx-auto max-w-xl p-4">
      <h2 className="text-2xl font-bold">Pain log</h2>
      <p className="text-sm text-gray-600">
        Placeholder data. This will connect to the pain board later.
      </p>
      <ul className="mt-4 space-y-2">
        {PLACEHOLDER_LOG.map((e) => (
          <li key={e.date} className="rounded-lg border bg-white p-3">
             <strong>{e.date}</strong>: <span className="capitalize">{e.severity}</span> pain. {e.note}
          </li>
  
        ))}
      </ul>
    </section>
  );
}

const CARDS = [
  { id: 'pain-log', title: 'Pain log', desc: 'See recent pain entries.', View: PainLogPlaceholder },
  { id: 'ask', title: 'How to ask about pain', desc: 'Turn your question into simple words.', View: AskAboutPain },
  { id: 'guides', title: 'Guides', desc: 'Easy-read guides with read aloud.', View: Guides },
  { id: 'products', title: 'Product matcher', desc: 'Find period products that fit.', View: ProductMatcher },
];

export default function Dashboard() {
  const [activeId, setActiveId] = useState(null);
  const active = CARDS.find((c) => c.id === activeId);

  if (active?.View) {
    return (
      <main className="mx-auto max-w-4xl p-4">
        <button onClick={() => setActiveId(null)} className="mb-4 underline">
          ← Back to dashboard
        </button>
        <active.View />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-4">
      <h1 className="text-3xl font-bold">Caregiver dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CARDS.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            className="rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm hover:border-purple-600"
          >
            <h2 className="text-lg font-semibold">{c.title}</h2>
            <p className="mt-1 text-sm text-gray-700">{c.desc}</p>
            {!c.View && <p className="mt-2 text-xs text-gray-500">Coming soon</p>}
          </button>
        ))}
      </div>
    </main>
  );
}