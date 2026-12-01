import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { apiGet, apiPost } from '../../lib/api';
import { QUALITIES, labelFor, CLINICAL_LOCATIONS, CLINICAL_INTENSITIES, CLINICAL_TIMINGS } from '../pain/painOptions';
import { BottomNav } from './Dashboard';

const DAY_OPTIONS = [
  { value: 7,  label: '7 days'  },
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
];

const INTENSITY_BADGE = {
  mild:     { bg: 'bg-sage-light', text: 'text-ink',         label: 'Mild'     },
  moderate: { bg: 'bg-mustard',    text: 'text-ink',         label: 'Moderate' },
  severe:   { bg: 'bg-oxblood',    text: 'text-paper-light', label: 'Severe'   },
};

function IntensityBadge({ intensity }) {
  const cfg = INTENSITY_BADGE[intensity] ?? INTENSITY_BADGE.mild;
  return (
    <span className={`shrink-0 rounded-full px-2 py-[3px] text-[11px] font-bold leading-none ${cfg.bg} ${cfg.text}`}>
      {cfg.label}
    </span>
  );
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });
}

function getDateRange(entries) {
  const dates = entries
    .filter(e => e.created_at)
    .map(e => new Date(e.created_at))
    .sort((a, b) => a - b);
  if (!dates.length) return '';
  const fmt = d => d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  return dates.length === 1 ? fmt(dates[0]) : `${fmt(dates[0])} – ${fmt(dates[dates.length - 1])}`;
}

const FOOTER_TEXT = "Prepared with HearHer from the person's own reports. Not a diagnosis.";

const PRINT_FONTS = "'Instrument Serif', serif";
const PRINT_BODY  = "'DM Sans', sans-serif";
const PRINT_MONO  = "'IBM Plex Mono', monospace";

function PrintView({ name, summary, entries }) {
  const title = name ? `Pain summary for ${name}` : 'Pain summary';
  const dateRange = getDateRange(entries);

  return (
    <div id="hearher-print">
      <div style={{ padding: '36px 40px', maxWidth: '680px', margin: '0 auto', fontFamily: PRINT_BODY, color: '#101010', fontSize: '11pt', lineHeight: '1.5' }}>

        <h1 style={{ fontFamily: PRINT_FONTS, fontSize: '22pt', margin: '0 0 3px', letterSpacing: '-0.02em' }}>
          {title}
        </h1>
        {dateRange && (
          <p style={{ fontSize: '9.5pt', color: '#4A4741', margin: '0 0 1px', fontFamily: PRINT_BODY }}>
            {dateRange}
          </p>
        )}
        <p style={{ fontSize: '9.5pt', color: '#4A4741', margin: '0 0 18px', fontFamily: PRINT_BODY }}>
          Reported by the person and caregiver
        </p>

        <h2 style={{ fontFamily: PRINT_FONTS, fontSize: '14pt', margin: '0 0 5px', borderBottom: '1px solid #ccc', paddingBottom: '3px' }}>
          Summary
        </h2>
        <p style={{ margin: '0 0 14px', fontSize: '10.5pt' }}>{summary.summary}</p>

        {summary.patterns?.length > 0 && (
          <>
            <h2 style={{ fontFamily: PRINT_FONTS, fontSize: '14pt', margin: '0 0 5px', borderBottom: '1px solid #ccc', paddingBottom: '3px' }}>
              Patterns
            </h2>
            <ul style={{ margin: '0 0 14px', paddingLeft: '17px', fontSize: '10pt', lineHeight: '1.65' }}>
              {summary.patterns.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </>
        )}

        {summary.questions?.length > 0 && (
          <>
            <h2 style={{ fontFamily: PRINT_FONTS, fontSize: '14pt', margin: '0 0 5px', borderBottom: '1px solid #ccc', paddingBottom: '3px' }}>
              Questions to ask the doctor
            </h2>
            <ol style={{ margin: '0 0 14px', paddingLeft: '17px', fontSize: '10pt', lineHeight: '1.65' }}>
              {summary.questions.map((q, i) => <li key={i}>{q}</li>)}
            </ol>
          </>
        )}

        {entries.length > 0 && (
          <>
            <h2 style={{ fontFamily: PRINT_FONTS, fontSize: '14pt', margin: '0 0 5px', borderBottom: '1px solid #ccc', paddingBottom: '3px' }}>
              Pain entries ({entries.length})
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9pt' }}>
              <thead>
                <tr>
                  {['Date', 'Location', 'Quality', 'Intensity', 'Timing'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left', padding: '3px 6px', background: '#f5f5f0',
                      borderBottom: '1px solid #ccc', fontFamily: PRINT_MONO,
                      fontSize: '7.5pt', textTransform: 'uppercase', letterSpacing: '.1em',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {entries.map((e, i) => (
                  <tr key={e.id ?? i} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '4px 6px', fontFamily: PRINT_MONO, fontSize: '8.5pt' }}>{fmtDate(e.created_at)}</td>
                    <td style={{ padding: '4px 6px' }}>{labelFor(CLINICAL_LOCATIONS, e.location)}</td>
                    <td style={{ padding: '4px 6px' }}>{labelFor(QUALITIES, e.quality)}</td>
                    <td style={{ padding: '4px 6px' }}>{labelFor(CLINICAL_INTENSITIES, e.intensity)}</td>
                    <td style={{ padding: '4px 6px' }}>{labelFor(CLINICAL_TIMINGS, e.timing)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        <p style={{ marginTop: '16px', fontSize: '8.5pt', color: '#4A4741', borderTop: '1px solid #eee', paddingTop: '8px', fontStyle: 'italic' }}>
          {FOOTER_TEXT}
        </p>
      </div>
    </div>
  );
}

export default function DoctorSummary() {
  const [days, setDays] = useState(30);
  const [name, setName] = useState(() => localStorage.getItem('hearher_name') ?? '');
  const [allEntries, setAllEntries] = useState(null);
  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleNameChange = (e) => {
    setName(e.target.value);
    localStorage.setItem('hearher_name', e.target.value);
  };

  useEffect(() => {
    apiGet('/api/pain')
      .then(data => setAllEntries(Array.isArray(data) ? data : []))
      .catch(() => setAllEntries([]));
  }, []);

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const filtered = (allEntries ?? []).filter(
    e => e.created_at && new Date(e.created_at) >= cutoff
  );

  const dateRange = getDateRange(filtered);
  const title = name.trim() ? `Pain summary for ${name.trim()}` : 'Pain summary';

  useEffect(() => {
    if (allEntries === null) return;
    const c = new Date();
    c.setDate(c.getDate() - days);
    const toSummarise = allEntries.filter(e => e.created_at && new Date(e.created_at) >= c);
    setSummaryLoading(true);
    setSummary(null);
    setError(null);
    apiPost('/api/ai/summarise', { entries: toSummarise })
      .then(data => { setSummary(data); setSummaryLoading(false); })
      .catch(() => { setError('Could not generate summary. Check the server is running.'); setSummaryLoading(false); });
  }, [allEntries, days]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative min-h-screen bg-paper font-sans flex flex-col overflow-hidden">
      <div aria-hidden="true" className="absolute right-[-60px] top-[-40px] w-[200px] h-[170px] rounded-[52%_48%_55%_45%] bg-slate opacity-[0.10]" />

      <div className="relative flex-1 flex flex-col px-[22px] pt-[52px]">
        <Link to="/caregiver" className="text-[15px] font-medium underline py-2 inline-block">
          ← Back
        </Link>

        <span className="font-mono text-[11.5px] font-medium uppercase tracking-[.14em] text-ink-muted block mt-[10px]">
          Caregiver · Doctor summary
        </span>
        <h1 className="font-serif text-[34px] leading-[1.08] tracking-[-0.02em] mt-2">
          {title}
        </h1>

        <div className="mt-3 flex items-center gap-2">
          <label htmlFor="patient-name" className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted shrink-0">
            Name:
          </label>
          <input
            id="patient-name"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Person's name (optional)"
            className="text-[14px] bg-transparent border-b border-ink/25 px-1 pb-[2px] flex-1 max-w-[220px] placeholder:text-ink-muted/40 focus:outline-none focus:border-ink"
          />
        </div>

        {(dateRange || (allEntries !== null && filtered.length > 0)) && (
          <p className="mt-2 text-[13px] text-ink-muted leading-[1.5]">
            {dateRange || `Past ${days} days`} · Reported by the person and caregiver
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted">
            Period:
          </span>
          {DAY_OPTIONS.map(opt => (
            <button
              key={opt.value}
              aria-pressed={opt.value === days}
              onClick={() => setDays(opt.value)}
              className={`rounded-full px-3 py-1 text-[14px] ${
                opt.value === days
                  ? 'bg-mustard text-ink font-semibold'
                  : 'border border-ink/14 bg-paper-light text-ink font-medium'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {allEntries !== null && (
          <p className="mt-3 text-[13px] text-ink-muted">
            {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'} in the past {days} days
          </p>
        )}

        {(allEntries === null || summaryLoading) && (
          <p className="mt-5 text-[15px] text-ink-muted">Generating summary…</p>
        )}

        {error && !summaryLoading && (
          <p className="mt-5 text-[15px] text-ink-muted">{error}</p>
        )}

        {summary && !summaryLoading && (
          <div className="mt-5 flex flex-col gap-4 pb-6">

            <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block mb-2">
                Summary
              </span>
              <p className="text-[15px] leading-[1.6]">{summary.summary}</p>
            </div>

            {summary.patterns?.length > 0 && (
              <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block mb-3">
                  Patterns
                </span>
                <ul className="flex flex-col gap-[10px]">
                  {summary.patterns.map((p, i) => (
                    <li key={i} className="flex gap-[10px] text-[14.5px] leading-[1.4]">
                      <span aria-hidden="true" className="mt-[6px] shrink-0 w-[6px] h-[6px] rounded-full bg-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {summary.questions?.length > 0 && (
              <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block mb-3">
                  Questions to ask the doctor
                </span>
                <ol className="flex flex-col gap-[10px]">
                  {summary.questions.map((q, i) => (
                    <li key={i} className="flex gap-[10px] text-[14.5px] leading-[1.4]">
                      <span className="shrink-0 font-mono text-[11px] text-ink-muted">{i + 1}.</span>
                      {q}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {filtered.length > 0 && (
              <div className="rounded-[24px] border border-ink/14 bg-white/72 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_rgba(0,0,0,0.06)] p-[18px]">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[.12em] text-ink-muted block mb-3">
                  Entries ({filtered.length})
                </span>
                <div className="flex flex-col gap-[8px]">
                  {filtered.map((e, i) => (
                    <div key={e.id ?? i} className="rounded-[14px] bg-paper-warm py-[9px] px-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-ink-muted shrink-0">{fmtDate(e.created_at)}</span>
                      <span className="text-[13px] leading-[1.3] flex-1 min-w-0 truncate">
                        {[labelFor(CLINICAL_LOCATIONS, e.location), labelFor(QUALITIES, e.quality), labelFor(CLINICAL_TIMINGS, e.timing)]
                          .filter(Boolean).join(' · ')}
                      </span>
                      <IntensityBadge intensity={e.intensity} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <button
                onClick={() => window.print()}
                className="h-12 rounded-full bg-ink text-paper-light px-5 text-[16px] font-medium self-start"
              >
                Print summary
              </button>
              <p className="text-[12px] text-ink-muted leading-[1.4] max-w-[320px] italic">
                {FOOTER_TEXT}
              </p>
            </div>

            {createPortal(
              <PrintView name={name.trim()} summary={summary} entries={filtered} />,
              document.body
            )}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
