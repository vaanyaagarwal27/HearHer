import { Link } from 'react-router-dom';

function GearIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}
import PageShell from '../../components/ui/PageShell';
import ReadAloudButton from '../../components/ui/ReadAloudButton';

const READ_TEXT =
  'Hi! What do you want to do? Tell how I feel. My stories. Learn about my body.';

export default function SelfHome() {
  return (
    <PageShell>
      <div className="relative min-h-screen overflow-hidden -mx-6 px-6 flex flex-col pt-14 pb-9 font-easy">

        <div
          aria-hidden="true"
          className="absolute bg-mustard opacity-[0.28] w-[180px] h-[150px] pointer-events-none"
          style={{ left: -50, top: -30, borderRadius: '48% 52% 46% 54%' }}
        />
        <div
          aria-hidden="true"
          className="absolute bg-sage opacity-[0.26] w-[150px] h-[130px] pointer-events-none"
          style={{ right: -50, top: 80, borderRadius: '52% 48% 55% 45%' }}
        />

        <div className="relative flex items-center justify-between">
          <div className="font-serif text-[40px] leading-none tracking-[-0.02em]">HearHer</div>
          <ReadAloudButton text={READ_TEXT} />
        </div>

        <h1 className="relative mt-12 text-[32px] font-bold leading-[1.2]">
          Hi! What do you want to do?
        </h1>

        <div className="relative mt-6 flex flex-col gap-4">

          <Link
            to="/pain"
            className="flex items-center gap-[18px] min-h-[136px] px-[22px] py-5 rounded-[28px] bg-mustard border-2 border-ink text-ink no-underline [box-shadow:0_4px_0_#101010]"
          >
            <div className="size-[72px] shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center">
              <svg aria-hidden="true" width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 10c0 0-14 8-14 20a14 14 0 0 0 28 0C38 18 24 10 24 10z" />
              </svg>
            </div>
            <span className="text-[26px] font-bold leading-[1.2]">Tell how I feel</span>
          </Link>

          <Link
            to="/me/stories"
            className="flex items-center gap-[18px] min-h-[136px] px-[22px] py-5 rounded-[28px] bg-sage border-2 border-ink text-ink no-underline [box-shadow:0_4px_0_#101010]"
          >
            <div className="size-[72px] shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center">
              <svg aria-hidden="true" width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="8" y="6" width="32" height="38" rx="4" />
                <path d="M15 16h18M15 24h18M15 32h10" />
              </svg>
            </div>
            <span className="text-[26px] font-bold leading-[1.2]">My stories</span>
          </Link>

          <Link
            to="/me/learn"
            className="flex items-center gap-[18px] min-h-[136px] px-[22px] py-5 rounded-[28px] bg-slate text-paper-light border-2 border-ink no-underline [box-shadow:0_4px_0_#101010]"
          >
            <div className="size-[72px] shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center text-ink">
              <svg aria-hidden="true" width="38" height="38" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="18" r="10" />
                <path d="M12 42c0-6.6 5.4-12 12-12s12 5.4 12 12" />
              </svg>
            </div>
            <span className="text-[26px] font-bold leading-[1.2]">Learn about my body</span>
          </Link>

        </div>

        <div className="flex-1" />

        <div className="relative flex items-center justify-center gap-6">
          <Link to="/" className="text-[17px] font-medium underline">
            Switch mode
          </Link>
          <Link to="/settings" className="flex items-center gap-1 text-[17px] font-medium text-ink-muted">
            <GearIcon /><span>Settings</span>
          </Link>
        </div>

      </div>
    </PageShell>
  );
}
