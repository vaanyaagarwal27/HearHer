import { Link, useLocation } from 'react-router-dom';

const PLACEHOLDER_ENTRY = {
  time: '6:40 pm',
  level: 'A lot',
  summary: 'Tummy · pounding · comes and goes',
  sayItAs: '"Tummy pain, pounding, very bad."',
  forDoctor: 'Severe, pounding lower-abdominal pain, intermittent.',
};

function BottomNav() {
  const { pathname } = useLocation();
  const links = [
    {
      label: 'Home',
      path: '/caregiver',
      icon: (
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11l8-6.5 8 6.5V20H4z" />
        </svg>
      ),
    },
    {
      label: 'Pain log',
      path: '/caregiver/log',
      icon: (
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 9h6M9 13h6M9 17h3" />
        </svg>
      ),
    },
    {
      label: 'Guides',
      path: '/caregiver/guides',
      icon: (
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 5.5c3-1.5 6-1.5 9 1 3-2.5 6-2.5 9-1V19c-3-1.5-6-1.5-9 1-3-2.5-6-2.5-9-1z" />
        </svg>
      ),
    },
  ];

  return (
    <nav aria-label="Main" className="sticky bottom-0 z-10 h-[78px] border-t border-ink/12 bg-paper-light/92 grid grid-cols-4 px-2 pb-[14px] pt-2">
      {links.map((item) => {
        const active = pathname === item.path;
        return (
          <Link
            key={item.label}
            to={item.path}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-[12.5px] ${active ? 'font-bold text-ink' : 'font-medium text-ink-muted'}`}
          >
            {item.icon}
            {item.label}
            {active && <span aria-hidden="true" className="w-[18px] h-[3px] rounded-[2px] bg-oxblood" />}
          </Link>
        );
      })}
      <button
        disabled
        className="flex flex-col items-center justify-center gap-1 text-[12.5px] font-medium text-ink-muted opacity-60 cursor-default"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21a8 8 0 1 0-7.4-5L3 21l5-1.6A8 8 0 0 0 12 21z" />
        </svg>
        Doctor
      </button>
    </nav>
  );
}

export default function Dashboard() {
  return (
    <div className="relative min-h-screen bg-paper font-sans flex flex-col overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-oxblood opacity-[0.14]" />
      <div aria-hidden="true" className="absolute left-[-70px] top-[300px] w-[160px] h-[140px] rounded-[48%_52%_46%_54%] bg-olive opacity-[0.16]" />

      <div className="relative flex-1 flex flex-col px-[22px] pt-[52px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
            Caregiver · Today
          </span>
          <Link to="/" className="text-[15px] font-medium underline py-3">
            Switch mode
          </Link>
        </div>

        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-[10px]">
          [NAME] told you something today.
        </h1>

        <div className="mt-[14px] rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
              Pain log · {PLACEHOLDER_ENTRY.time}
            </span>
            <span className="flex items-center gap-[6px] px-[10px] py-[5px] rounded-full bg-oxblood text-paper-light text-[13px] font-bold leading-none">
              <span aria-hidden="true" className="flex gap-[3px]">
                <span className="w-2 h-2 rounded-[2px] bg-paper-light" />
                <span className="w-2 h-2 rounded-[2px] bg-paper-light" />
                <span className="w-2 h-2 rounded-[2px] bg-paper-light" />
              </span>
              {PLACEHOLDER_ENTRY.level}
            </span>
          </div>

          <p className="text-[19px] font-medium leading-[1.3]">
            {PLACEHOLDER_ENTRY.summary}
          </p>

          <div className="grid grid-cols-2 gap-[10px]">
            <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                Say it as
              </span>
              <span className="mt-1 text-[14.5px] leading-[1.4] block">
                {PLACEHOLDER_ENTRY.sayItAs}
              </span>
            </div>
            <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                For the doctor
              </span>
              <span className="mt-1 text-[14.5px] leading-[1.4] block">
                {PLACEHOLDER_ENTRY.forDoctor}
              </span>
            </div>
          </div>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="h-12 rounded-full bg-ink text-paper-light flex items-center justify-center gap-2 text-[16px] font-medium"
          >
            Add to doctor summary <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="mt-[14px] grid grid-cols-2 gap-3 pb-6">
          <Link
            to="/caregiver/ask"
            className="h-[86px] rounded-[22px] bg-mustard py-[14px] px-4 flex flex-col justify-between"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v11H9l-5 4z" />
              <path d="M10 9.5a2 2 0 1 1 2.5 2c-.4.1-.5.5-.5.9" />
            </svg>
            <span className="text-[17px] font-bold">Ask about pain</span>
          </Link>

          <Link
            to="/caregiver/guides"
            className="h-[86px] rounded-[22px] bg-sage py-[14px] px-4 flex flex-col justify-between"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 5.5c3-1.5 6-1.5 9 1 3-2.5 6-2.5 9-1V19c-3-1.5-6-1.5-9 1-3-2.5-6-2.5-9-1z" />
              <path d="M12 6.5V20" />
            </svg>
            <span className="text-[17px] font-bold">Easy-read guides</span>
          </Link>

          <Link
            to="/caregiver/products"
            className="h-[86px] rounded-[22px] bg-slate text-paper-light py-[14px] px-4 flex flex-col justify-between"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 8h14l-1.2 11H6.2z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
            <span className="text-[17px] font-bold">Find products</span>
          </Link>

          <Link
            to="/caregiver/log"
            className="h-[86px] rounded-[22px] bg-oxblood text-paper-light py-[14px] px-4 flex flex-col justify-between"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="4" width="14" height="17" rx="2" />
              <path d="M9 9h6M9 13h6M9 17h3" />
            </svg>
            <span className="text-[17px] font-bold">Pain log</span>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
