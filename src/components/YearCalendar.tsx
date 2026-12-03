import React, { useState } from 'react';
import { DayKind, SCHOOL_YEAR } from '../data/school';
import { Bi, useLang } from '../i18n/lang';
import { useInView } from './Reveal';
import './YearCalendar.css';

type Filter = 'all' | Exclude<DayKind, 'school'>;
const FILTERS: { key: Filter; label: Bi }[] = [
  { key: 'all', label: { en: 'Everything', ur: 'سب کچھ' } },
  { key: 'exam', label: { en: 'Exams', ur: 'امتحانات' } },
  { key: 'holiday', label: { en: 'Holidays', ur: 'چھٹیاں' } },
  { key: 'event', label: { en: 'Events & days', ur: 'تقریبات اور دن' } },
];

const KEYS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** The school year as twelve spiral-bound calendar pages, April to March. */
const YearCalendar: React.FC = () => {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLOListElement>(0.12);
  const now = KEYS[new Date().getMonth()];
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <section id="calendar" className="section year" aria-labelledby="year-title">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'The school year', ur: 'تعلیمی سال' })}</span>
          <h2 id="year-title" className="section-title">{t({ en: 'A year at Cambridge, month by month', ur: 'کیمبرج میں ایک سال، مہینہ بہ مہینہ' })}</h2>
          <p className="lead">{t({
            en: 'Our session runs April to March, like every school in Punjab. Exact dates for Eid and vacations follow the government’s announcements and go up on the notice board.',
            ur: 'پنجاب کے ہر اسکول کی طرح ہمارا سیشن اپریل سے مارچ تک چلتا ہے۔ عید اور چھٹیوں کی صحیح تاریخیں حکومت کے اعلان کے مطابق نوٹس بورڈ پر لگائی جاتی ہیں۔',
          })}</p>
        </div>
        <div className="chips year__chips" role="group" aria-label={t({ en: 'Show in the calendar', ur: 'کیلنڈر میں دکھائیں' })}>
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className={`chip chip--${f.key} ${filter === f.key ? 'is-active' : ''}`} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {t(f.label)}
            </button>
          ))}
        </div>
        <ol ref={ref} className={`year__grid ${inView ? 'is-in' : ''} ${filter !== 'all' ? 'is-filtered' : ''}`}>
          {SCHOOL_YEAR.map((m, i) => {
            const current = m.key === now;
            const match = filter === 'all' || m.items.some((it) => it.kind === filter);
            return (
              <li
                key={m.key}
                className={`month ${m.holiday ? 'month--holiday' : ''} ${current ? 'is-now' : ''} ${match ? '' : 'is-dim'}`}
                style={{ '--i': i } as React.CSSProperties}
                aria-current={current ? 'date' : undefined}
              >
                <span className="month__rings" aria-hidden="true" />
                <h3 className="month__name">{t(m.name)}</h3>
                {m.holiday && <span className="month__stamp">{t({ en: 'Holidays', ur: 'چھٹیاں' })}</span>}
                <ul className="month__items">
                  {m.items.map((it) => (
                    <li key={it.text.en} className={`k-${it.kind} ${filter !== 'all' && it.kind === filter ? 'is-hit' : ''}`}>{t(it.text)}</li>
                  ))}
                </ul>
                {current && <span className="month__now hand">{t({ en: 'We are here', ur: 'ہم یہاں ہیں' })}</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default YearCalendar;
