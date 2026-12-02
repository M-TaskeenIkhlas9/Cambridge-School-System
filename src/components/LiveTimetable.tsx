import React, { useEffect, useMemo, useState } from 'react';
import { SCHOOL_DAY } from '../data/school';
import './LiveTimetable.css';

const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const fmt = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, '0')}`;
};

/** Current time in Pakistan, regardless of the visitor's own timezone. */
function pakistanNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { minutes: Number(get('hour')) * 60 + Number(get('minute')), weekday: get('weekday') };
}

const LiveTimetable: React.FC = () => {
  const [now, setNow] = useState(pakistanNow);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(pakistanNow()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const { current, status, progress } = useMemo(() => {
    const first = toMin(SCHOOL_DAY[0].start);
    const last = toMin(SCHOOL_DAY[SCHOOL_DAY.length - 1].end);
    if (now.weekday === 'Sun') return { current: -1, status: 'It’s Sunday. Classes start again Monday at 8:00.', progress: 0 };
    if (now.minutes < first) return { current: -1, status: 'Gates open soon. First bell at 8:00.', progress: 0 };
    if (now.minutes >= last) return { current: -1, status: 'School’s over for today. Homework time!', progress: 0 };
    const i = SCHOOL_DAY.findIndex((p) => now.minutes >= toMin(p.start) && now.minutes < toMin(p.end));
    const p = SCHOOL_DAY[i];
    const pct = ((now.minutes - toMin(p.start)) / (toMin(p.end) - toMin(p.start))) * 100;
    return { current: i, status: `Right now: ${p.label}`, progress: pct };
  }, [now]);

  const focus = picked ?? (current >= 0 ? current : null);

  return (
    <div className="tt card" aria-label="A school day at Cambridge">
      <span className="tt__tape" aria-hidden="true" />
      <div className="tt__head">
        <p className="tt__title">A day at Cambridge</p>
        <p className={`tt__status ${current >= 0 ? 'is-live' : ''}`} aria-live="polite">
          {current >= 0 && <span className="tt__dot" aria-hidden="true" />}
          {status}
        </p>
      </div>
      <ol className="tt__list">
        {SCHOOL_DAY.map((p, i) => (
          <li key={p.start} className={`${i === current ? 'is-now' : ''} ${i === focus ? 'is-focus' : ''} ${current >= 0 && i < current ? 'is-done' : ''}`}>
            <button type="button" onClick={() => setPicked(i === picked ? null : i)} aria-expanded={i === focus}>
              <span className="tt__time">{fmt(p.start)}</span>
              <span className="tt__label">{p.label}</span>
              {current >= 0 && i < current && <span className="tt__tick" aria-label="done">✓</span>}
              {i === current && <span className="tt__bar" style={{ '--p': `${progress}%` } as React.CSSProperties} />}
            </button>
            {i === focus && p.note && <p className="tt__note">{p.note}</p>}
          </li>
        ))}
      </ol>
      <p className="tt__foot">Pakistan time · tap a period to peek inside</p>
    </div>
  );
};

export default LiveTimetable;
