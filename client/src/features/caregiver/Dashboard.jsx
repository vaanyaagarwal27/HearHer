import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function GearIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}
import { apiGet } from '../../lib/api';
import { labelFor, LOCATIONS, QUALITIES, INTENSITIES, TIMINGS } from '../pain/painOptions';

const INTENSITY_CFG = {
  mild:     { badge: 'bg-sage-light text-ink',        bars: 1, label: 'A little' },
  moderate: { badge: 'bg-mustard text-ink',           bars: 2, label: 'Medium'   },
  severe:   { badge: 'bg-oxblood text-paper-light',   bars: 3, label: 'A lot'    },
};

function fmtTime(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('en-AU', {
    hour: 'numeric', minute: '2-digit', hour12: true,
  }).toLowerCase();
}

function IntensityBadge({ intensity }) {
  const cfg = INTENSITY_CFG[intensity] ?? INTENSITY_CFG.mild;
  return (
    <span className={`flex items-center gap-[6px] px-[10px] py-[5px] rounded-full text-[13px] font-bold leading-none ${cfg.badge}`}>
      <span aria-hidden="true" className="flex gap-[3px]">
        {Array.from({ length: cfg.bars }).map((_, i) => (
          <span key={i} className="w-2 h-2 rounded-[2px] bg-current" />
        ))}
      </span>
      {cfg.label}
    </span>
  );
}

export function BottomNav() {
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
      <Link
        to="/caregiver/doctor"
        aria-current={pathname === '/caregiver/doctor' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center gap-1 text-[12.5px] ${pathname === '/caregiver/doctor' ? 'font-bold text-ink' : 'font-medium text-ink-muted'}`}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21a8 8 0 1 0-7.4-5L3 21l5-1.6A8 8 0 0 0 12 21z" />
        </svg>
        Doctor
        {pathname === '/caregiver/doctor' && <span aria-hidden="true" className="w-[18px] h-[3px] rounded-[2px] bg-oxblood" />}
      </Link>
    </nav>
  );
}

export default function Dashboard() {
  const [entry, setEntry] = useState(undefined);

  useEffect(() => {
    apiGet('/api/pain')
      .then((data) => setEntry(data[0] ?? null))
      .catch(() => setEntry(null));
  }, []);

  const summary = entry
    ? [
        labelFor(LOCATIONS, entry.location),
        labelFor(QUALITIES, entry.quality),
        labelFor(TIMINGS, entry.timing),
      ].filter(Boolean).join(' · ')
    : '';

  return (
    <div className="relative min-h-screen bg-paper font-sans flex flex-col overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-oxblood opacity-[0.14]" />
      <div aria-hidden="true" className="absolute left-[-70px] top-[300px] w-[160px] h-[140px] rounded-[48%_52%_46%_54%] bg-olive opacity-[0.16]" />

      <div className="relative flex-1 flex flex-col px-[22px] pt-[52px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
            Caregiver · Today
          </span>
          <div className="flex items-center gap-3">
            <Link to="/settings" className="flex items-center gap-1 text-[14px] font-medium text-ink-muted py-3">
              <GearIcon /><span>Settings</span>
            </Link>
            <Link to="/" className="text-[15px] font-medium underline py-3">
              Switch mode
            </Link>
          </div>
        </div>

        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-[10px]">
          Here is what was shared.
        </h1>

        {entry === undefined && (
          <p className="mt-[14px] text-[15px] text-ink-muted">Loading…</p>
        )}

        {entry === null && (
          <p className="mt-[14px] text-[17px] text-ink-muted">Nothing reported yet.</p>
        )}

        {entry && (
          <div className="mt-[14px] rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
                Pain log · {fmtTime(entry.created_at)}
              </span>
              <IntensityBadge intensity={entry.intensity} />
            </div>

            <p className="text-[19px] font-medium leading-[1.3]">{summary}</p>

            <div className="grid grid-cols-2 gap-[10px]">
              <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                  Say it as
                </span>
                <span className="mt-1 text-[14.5px] leading-[1.4] block">
                  {entry.caregiver_text ?? '—'}
                </span>
              </div>
              <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                  For the doctor
                </span>
                <span className="mt-1 text-[14.5px] leading-[1.4] block">
                  {entry.clinical_text ?? '—'}
                </span>
              </div>
            </div>

            <Link
              to="/caregiver/doctor"
              className="h-12 rounded-full bg-ink text-paper-light flex items-center justify-center gap-2 text-[16px] font-medium"
            >
              Add to doctor summary <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}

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

          <Link
            to="/caregiver/stories"
            className="col-span-2 h-[86px] rounded-[22px] bg-sage-light py-[14px] px-4 flex flex-col justify-between"
          >
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 7c0-1.1.9-2 2-2h7v14H4a2 2 0 0 1-2-2V7z" />
              <path d="M22 7c0-1.1-.9-2-2-2h-7v14h7a2 2 0 0 0 2-2V7z" />
              <path d="M12 5v14" />
            </svg>
            <span className="text-[17px] font-bold">Social stories</span>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
