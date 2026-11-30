import { useState } from 'react';
import Button from '../../components/ui/Button';
import ChoiceTile from '../../components/ui/ChoiceTile';
import { QUESTIONS, getRecommendations } from './productLogic';
import { TickIcon, CrossIcon } from './quizIcons';

function ProductCard({ product, badge }) {
  return (
    <div className="rounded-[26px] border-2 border-ink bg-paper-light p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        {badge && (
          <span className="rounded-full bg-mustard px-3 py-1 text-xs font-medium text-ink">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-gray-700">
        <strong>Ease of use:</strong> {product.ease.rating}/5 ({product.ease.label}). {product.ease.note}
      </p>
      <div className="mt-3 grid gap-4">
        <div>
          <h4 className="text-sm font-semibold text-green-700">Pros</h4>
          <ul className="mt-1 list-disc pl-5 text-sm">
            {product.pros.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-red-700">Cons</h4>
          <ul className="mt-1 list-disc pl-5 text-sm">
            {product.cons.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ProductMatcher() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const done = step >= QUESTIONS.length;

  const answer = (value) => {
    setAnswers((a) => ({ ...a, [QUESTIONS[step].id]: value }));
    setStep((s) => s + 1);
  };
  const reset = () => { setAnswers({}); setStep(0); };

  if (!done) {
    const q = QUESTIONS[step];
    return (
      <section aria-live="polite" className="py-4">
        <p className="text-sm text-gray-600">Question {step + 1} of {QUESTIONS.length}</p>
        <h2 className="mt-1 text-2xl font-bold">{q.text}</h2>
        <p className="mt-2 text-gray-700">{q.help}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <ChoiceTile
            icon={<TickIcon />}
            label="Yes"
            selected={answers[q.id] === 'yes'}
            onClick={() => answer('yes')}
          />
          <ChoiceTile
            icon={<CrossIcon />}
            label="No"
            selected={answers[q.id] === 'no'}
            onClick={() => answer('no')}
          />
        </div>
        {step > 0 && (
          <Button variant="secondary" onClick={() => setStep((s) => s - 1)} className="mt-4">
            Back
          </Button>
        )}
      </section>
    );
  }

  const { top, others } = getRecommendations(answers);
  return (
    <section className="space-y-4 py-4">
      <h2 className="text-2xl font-bold">Suggested products</h2>
      <p className="text-sm text-gray-700">
        This is a starting point, not medical advice. A doctor, nurse or occupational therapist can help with personal needs and comfort.
      </p>
      {top.map((p, i) => (
        <ProductCard key={p.key} product={p} badge={i === 0 ? 'Best match' : 'Also consider'} />
      ))}
      <details className="rounded-[26px] border-2 border-ink p-4">
        <summary className="cursor-pointer font-medium">Other options (lower match)</summary>
        <div className="mt-3 space-y-4">
          {others.map((p) => <ProductCard key={p.key} product={p} />)}
        </div>
      </details>
      <Button variant="secondary" onClick={reset}>Start again</Button>
    </section>
  );
} 