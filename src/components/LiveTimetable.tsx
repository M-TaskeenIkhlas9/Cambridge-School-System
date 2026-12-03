import React, { useEffect, useMemo, useState } from 'react';
import { SCHOOL_DAY } from '../data/school';
import { useLang } from '../i18n/lang';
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

const STATUS = {
  sunday: { en: 'It’s Sunday. Classes start again Monday at 8:00.', ur: 'آج اتوار ہے۔ کلاسیں پیر کو صبح 8:00 بجے شروع ہوں گی۔' },
  before: { en: 'Gates open soon. First bell at 8:00.', ur: 'گیٹ جلد کھلے گا۔ پہلی گھنٹی 8:00 بجے۔' },
  after: { en: 'School’s over for today. Homework time!', ur: 'آج کی چھٹی ہو گئی۔ اب ہوم ورک کا وقت!' },
  now: { en: 'Right now: ', ur: 'اس وقت: ' },
};

const LiveTimetable: React.FC = () => {
  const { t } = useLang();
  const [now, setNow] = useState(pakistanNow);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(pakistanNow()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const { current, status, progress } = useMemo(() => {
    const first = toMin(SCHOOL_DAY[0].start);
    const last = toMin(SCHOOL_DAY[SCHOOL_DAY.length - 1].end);
    if (now.weekday === 'Sun') return { current: -1, status: t(STATUS.sunday), progress: 0 };
    if (now.minutes < first) return { current: -1, status: t(STATUS.before), progress: 0 };
    if (now.minutes >= last) return { current: -1, status: t(STATUS.after), progress: 0 };
    const i = SCHOOL_DAY.findIndex((p) => now.minutes >= toMin(p.start) && now.minutes < toMin(p.end));
    const p = SCHOOL_DAY[i];
    const pct = ((now.minutes - toMin(p.start)) / (toMin(p.end) - toMin(p.start))) * 100;
    return { current: i, status: t(STATUS.now) + t(p.label), progress: pct };
  }, [now, t]);

  const focus = picked ?? (current >= 0 ? current : null);

  return (
    <div id="timetable" className="tt card" aria-label={t({ en: 'A school day at Cambridge', ur: 'کیمبرج میں اسکول کا ایک دن' })}>
      <span className="tt__tape" aria-hidden="true" />
      <div className="tt__head">
        <p className="tt__title">{t({ en: 'A day at Cambridge', ur: 'کیمبرج میں ایک دن' })}</p>
        <p className={`tt__status ${current >= 0 ? 'is-live' : ''}`} aria-live="polite">
          {current >= 0 && <span className="tt__dot" aria-hidden="true" />}
          {status}
        </p>
      </div>
      <ol className="tt__list">
        {SCHOOL_DAY.map((p, i) => (
          <li key={p.start} className={`${i === current ? 'is-now' : ''} ${i === focus ? 'is-focus' : ''} ${current >= 0 && i < current ? 'is-done' : ''}`}>
            <button type="button" onClick={() => setPicked(i === picked ? null : i)} aria-expanded={i === focus}>
              <span className="tt__time" dir="ltr">{fmt(p.start)}</span>
              <span className="tt__label">{t(p.label)}</span>
              {current >= 0 && i < current && <span className="tt__tick" aria-label={t({ en: 'done', ur: 'مکمل' })}>✓</span>}
              {i === current && <span className="tt__bar" style={{ '--p': `${progress}%` } as React.CSSProperties} />}
            </button>
            {i === focus && p.note && <p className="tt__note">{t(p.note)}</p>}
          </li>
        ))}
      </ol>
      <p className="tt__foot">{t({ en: 'Pakistan time · tap a period to peek inside', ur: 'پاکستانی وقت · کسی پیریڈ پر ٹیپ کر کے دیکھیں' })}</p>
    </div>
  );
};

export default LiveTimetable;
