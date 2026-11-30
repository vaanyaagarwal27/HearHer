import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QUESTIONS, getRecommendations } from './productLogic';

function ProductCard({ product, badge }) {
  return (
    <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-serif text-[20px] leading-[1.2]">{product.name}</h3>
        {badge && (
          <span className="rounded-full bg-mustard text-ink px-3 py-1 text-[12px] font-medium shrink-0">
            {badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-[14.5px] text-ink-muted leading-[1.4]">
        <strong className="text-ink">Ease of use:</strong> {product.ease.rating}/5 ({product.ease.label}). {product.ease.note}
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div>
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-sage block">Pros</span>
          <ul className="mt-1 list-disc pl-5 text-[14px] leading-[1.5]">
            {product.pros.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div>
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-oxblood block">Cons</span>
          <ul className="mt-1 list-disc pl-5 text-[14px] leading-[1.5]">
            {product.cons.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

function BackLink() {
  return (
    <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
      ← Back
    </Link>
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
      <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
        <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-slate opacity-[0.12]" />

        <div aria-live="polite" className="relative px-[22px] pt-[52px] pb-10 max-w-xl">
          <BackLink />

          <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted block mt-[10px]">
            Question {step + 1} of {QUESTIONS.length}
          </span>
          <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-2">
            {q.text}
          </h1>
          <p className="mt-2 text-[14.5px] text-ink-muted leading-[1.5]">{q.help}</p>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => answer('yes')}
              className="h-12 flex-1 rounded-full bg-ink text-paper-light text-[16px] font-medium"
            >
              Yes
            </button>
            <button
              onClick={() => answer('no')}
              className="h-12 flex-1 rounded-full border-2 border-ink text-ink text-[16px] font-medium"
            >
              No
            </button>
          </div>

          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="mt-4 text-[15px] font-medium underline"
            >
              Back
            </button>
          )}
        </div>
      </div>
    );
  }

  const { top, others } = getRecommendations(answers);
  return (
    <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-slate opacity-[0.12]" />

      <div className="relative px-[22px] pt-[52px] pb-10 max-w-3xl flex flex-col gap-4">
        <BackLink />

        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
          Find products
        </span>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em]">
          Suggested products
        </h1>
        <p className="text-[14.5px] text-ink-muted leading-[1.5]">
          This is a starting point, not medical advice. A doctor, nurse or occupational therapist can help with personal needs and comfort.
        </p>

        {top.map((p, i) => (
          <ProductCard key={p.key} product={p} badge={i === 0 ? 'Best match' : 'Also consider'} />
        ))}

        <details className="rounded-[24px] border border-ink/14 bg-white/72 p-[18px]">
          <summary className="cursor-pointer text-[15px] font-medium">Other options (lower match)</summary>
          <div className="mt-4 flex flex-col gap-4">
            {others.map((p) => <ProductCard key={p.key} product={p} />)}
          </div>
        </details>

        <button
          onClick={reset}
          className="h-12 self-start rounded-full border-2 border-ink text-ink px-6 text-[16px] font-medium"
        >
          Start again
        </button>
      </div>
    </div>
  );
}
