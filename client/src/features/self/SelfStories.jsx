import { Link } from 'react-router-dom';
import ReadAloudButton from '../../components/ui/ReadAloudButton';

export default function SelfStories() {
  return (
    <div className="relative min-h-screen bg-paper font-easy overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-mustard opacity-[0.22]" />

      <div className="relative px-6 pt-[52px] pb-10 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <Link to="/me" className="text-[18px] font-bold underline py-2 inline-block">
            ← Back
          </Link>
          <ReadAloudButton text="My stories. No stories yet. Ask your helper to make one." />
        </div>

        <h1 className="text-[34px] font-bold leading-[1.15]">My stories</h1>

        <div className="mt-4 rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[22px] flex flex-col items-center gap-4 text-center">
          <svg aria-hidden="true" width="64" height="64" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ink-muted">
            <rect x="8" y="6" width="32" height="38" rx="4" />
            <path d="M15 16h18M15 24h18M15 32h10" />
          </svg>
          <p className="text-[22px] font-bold leading-[1.3]">No stories yet.</p>
          <p className="text-[20px] leading-[1.4] text-ink-muted">Ask your helper to make one.</p>
        </div>
      </div>
    </div>
  );
}
