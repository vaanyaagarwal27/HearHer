import { Link } from 'react-router-dom'

function GearIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}
import PageShell from '../../components/ui/PageShell'
import ReadAloudButton from '../../components/ui/ReadAloudButton'

const READ_TEXT =
  'Who is using HearHer? Me — I want to tell how I feel. I help someone — I am a parent or carer.'

function saveMode(mode) {
  localStorage.setItem('hearher_mode', mode)
}

export default function ModeSelect() {
  return (
    <PageShell>
      {/* -mx-6 cancels PageShell's px-6 so the wrapper fills the full column width;
          px-6 re-applies content padding; overflow-hidden clips the decorative blobs */}
      <div className="relative min-h-screen overflow-hidden -mx-6 px-6 flex flex-col pt-14 pb-9">

        {/* Decorative blobs — olive top-left, oxblood top-right, mustard bottom-right */}
        <div
          aria-hidden="true"
          className="absolute bg-olive opacity-[0.22] w-[170px] h-[140px] pointer-events-none"
          style={{ left: -46, top: -30, borderRadius: '48% 52% 46% 54%' }}
        />
        <div
          aria-hidden="true"
          className="absolute bg-oxblood opacity-[0.16] w-[150px] h-[130px] pointer-events-none"
          style={{ right: -50, top: 70, borderRadius: '52% 48% 55% 45%' }}
        />
        <div
          aria-hidden="true"
          className="absolute bg-mustard opacity-[0.22] w-[170px] h-[150px] rounded-full pointer-events-none"
          style={{ right: -30, bottom: -40 }}
        />

        {/* Header: wordmark + settings + read-aloud */}
        <div className="relative flex items-center justify-between">
          <div className="font-serif text-[44px] leading-none tracking-[-0.02em]">HearHer</div>
          <div className="flex items-center gap-3">
            <Link to="/settings" className="flex items-center gap-1 text-[15px] font-medium text-ink-muted">
              <GearIcon /><span>Settings</span>
            </Link>
            <ReadAloudButton text={READ_TEXT} />
          </div>
        </div>

        {/* Tagline */}
        <div className="relative mt-[10px] text-[20px] leading-[1.4]">Tell how you feel. Get help.</div>

        {/* Screen question */}
        <h1 className="relative m-0 mt-14 text-[32px] leading-[1.2] font-bold">
          Who is using HearHer?
        </h1>

        {/* Mode tiles */}
        <div className="relative mt-6 flex flex-col gap-4">

          {/* Me tile */}
          <Link
            to="/me"
            onClick={() => saveMode('self')}
            className="flex items-center gap-[18px] min-h-[148px] px-[22px] py-5 rounded-[28px] bg-mustard border-2 border-ink text-ink no-underline [box-shadow:0_4px_0_#101010]"
          >
            <div className="size-[84px] shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center">
              <svg aria-hidden="true" width="50" height="50" viewBox="0 0 48 48" fill="none" stroke="#101010" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="24" cy="15" r="7.5" />
                <path d="M10 42c1.5-8.5 7-13.5 14-13.5S36.5 33.5 38 42" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-[32px] font-bold leading-[1.1]">Me</div>
              <div className="text-[19px] leading-[1.35]">I want to tell how I feel</div>
            </div>
          </Link>

          {/* I help someone tile */}
          <Link
            to="/caregiver"
            onClick={() => saveMode('caregiver')}
            className="flex items-center gap-[18px] min-h-[148px] px-[22px] py-5 rounded-[28px] bg-sage border-2 border-ink text-ink no-underline [box-shadow:0_4px_0_#101010]"
          >
            <div className="size-[84px] shrink-0 rounded-full bg-paper border-2 border-ink flex items-center justify-center">
              <svg aria-hidden="true" width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="#101010" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="17" cy="15" r="6" />
                <circle cx="33" cy="19" r="5" />
                <path d="M5 40c1-7.5 5.5-12 12-12s11 4.5 12 12" />
                <path d="M27 31.5c1.6-1.6 3.7-2.5 6-2.5 5.2 0 8.8 3.8 9.6 11" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <div className="text-[30px] font-bold leading-[1.1]">I help someone</div>
              <div className="text-[19px] leading-[1.35]">I am a parent or carer</div>
            </div>
          </Link>

        </div>

        {/* Push footer to bottom */}
        <div className="flex-1" />

        {/* Footer */}
        <div className="relative text-[18px] leading-[1.4] text-ink-muted text-center">
          You can change this later.
        </div>

      </div>
    </PageShell>
  )
}
