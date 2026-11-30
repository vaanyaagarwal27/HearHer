import { Link } from 'react-router-dom';

const PLACEHOLDER_LOG = [
  { id: 1, date: 'Mon', time: '6:40 pm', severity: 'severe', level: 'A lot', note: 'Tummy · pounding · comes and goes' },
  { id: 2, date: 'Tue', time: '2:15 pm', severity: 'moderate', level: 'Some', note: 'Back · dull · all the time' },
  { id: 3, date: 'Wed', time: '10:30 am', severity: 'mild', level: 'A little', note: 'Tummy · soft · comes and goes' },
];

const SEVERITY_STYLES = {
  severe:   { badge: 'bg-oxblood text-paper-light', bars: 3 },
  moderate: { badge: 'bg-mustard text-ink',         bars: 2 },
  mild:     { badge: 'bg-sage-light text-ink',      bars: 1 },
};

function SeverityBadge({ severity, level }) {
  const { badge, bars } = SEVERITY_STYLES[severity];
  return (
    <span className={`flex items-center gap-[6px] px-[10px] py-[5px] rounded-full text-[13px] font-bold leading-none ${badge}`}>
      <span aria-hidden="true" className="flex gap-[3px]">
        {Array.from({ length: bars }).map((_, i) => (
          <span key={i} className="w-2 h-2 rounded-[2px] bg-current" />
        ))}
      </span>
      {level}
    </span>
  );
}

export default function PainLog() {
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

        <p className="mt-2 text-[14.5px] text-ink-muted leading-[1.5]">
          Placeholder data. This will connect to the pain board later.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          {PLACEHOLDER_LOG.map((entry) => (
            <div
              key={entry.id}
              className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted">
                  {entry.date} · {entry.time}
                </span>
                <SeverityBadge severity={entry.severity} level={entry.level} />
              </div>
              <p className="text-[19px] font-medium leading-[1.3]">{entry.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
