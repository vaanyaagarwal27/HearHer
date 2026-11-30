import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet } from '../../lib/api';
import { labelFor, LOCATIONS, QUALITIES, TIMINGS } from '../pain/painOptions';

const INTENSITY_CFG = {
  mild:     { badge: 'bg-sage-light text-ink',       bars: 1, label: 'A little' },
  moderate: { badge: 'bg-mustard text-ink',          bars: 2, label: 'Medium'   },
  severe:   { badge: 'bg-oxblood text-paper-light',  bars: 3, label: 'A lot'    },
};

function fmtDateTime(iso) {
  if (!iso) return { date: '', time: '' };
  const d = new Date(iso);
  return {
    date: d.toLocaleDateString('en-AU', { weekday: 'short' }),
    time: d.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase(),
  };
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

export default function PainLog() {
  const [entries, setEntries] = useState(null);

  useEffect(() => {
    apiGet('/api/pain')
      .then(setEntries)
      .catch(() => setEntries([]));
  }, []);

  return (
    <div className="relative min-h-screen bg-paper font-sans overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-oxblood opacity-[0.14]" />

      <div className="relative px-[22px] pt-[52px] pb-10">
        <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
          ← Back
        </Link>

        <div className="flex items-center justify-between mt-[10px]">
          <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
            Pain log
          </span>
        </div>

        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-2">
          Recent entries
        </h1>

        {entries === null && (
          <p className="mt-5 text-[15px] text-ink-muted">Loading…</p>
        )}

        {entries !== null && entries.length === 0 && (
          <p className="mt-5 text-[17px] text-ink-muted">Nothing reported yet.</p>
        )}

        {entries !== null && entries.length > 0 && (
          <div className="mt-5 flex flex-col gap-3">
            {entries.map((e) => {
              const { date, time } = fmtDateTime(e.created_at);
              const note = [
                labelFor(LOCATIONS, e.location),
                labelFor(QUALITIES, e.quality),
                labelFor(TIMINGS, e.timing),
              ].filter(Boolean).join(' · ');
              return (
                <div
                  key={e.id}
                  className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
                      {date} · {time}
                    </span>
                    <IntensityBadge intensity={e.intensity} />
                  </div>
                  <p className="text-[19px] font-medium leading-[1.3]">{note}</p>
                  {(e.caregiver_text || e.clinical_text) && (
                    <div className="grid grid-cols-2 gap-[10px]">
                      {e.caregiver_text && (
                        <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
                          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                            Say it as
                          </span>
                          <span className="mt-1 text-[14px] leading-[1.4] block">{e.caregiver_text}</span>
                        </div>
                      )}
                      {e.clinical_text && (
                        <div className="rounded-[14px] bg-paper-warm py-[10px] px-3">
                          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block">
                            For the doctor
                          </span>
                          <span className="mt-1 text-[14px] leading-[1.4] block">{e.clinical_text}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
