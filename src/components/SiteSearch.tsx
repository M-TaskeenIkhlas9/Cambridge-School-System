import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FACILITIES, FAQS, NOTICES, SCHOOL_YEAR, STAGES } from '../data/school';
import { Bi, useLang } from '../i18n/lang';
import './SiteSearch.css';

type Entry = { title: Bi; hint: Bi; to: string; group: Bi };

const G = {
  page: { en: 'Page', ur: 'صفحہ' },
  faq: { en: 'Question', ur: 'سوال' },
  facility: { en: 'Campus', ur: 'سہولت' },
  calendar: { en: 'Calendar', ur: 'کیلنڈر' },
  stage: { en: 'Classes', ur: 'کلاسیں' },
  notice: { en: 'Notice', ur: 'نوٹس' },
};

/** Everything a parent might look for, in both languages, built once from the site's own data. */
function buildIndex(): Entry[] {
  const pages: Entry[] = [
    { to: '/', title: { en: 'Home', ur: 'ہوم' }, hint: { en: 'Overview, timetable, notice board', ur: 'تعارف، ٹائم ٹیبل، نوٹس بورڈ' }, group: G.page },
    { to: '/about', title: { en: 'About us', ur: 'ہمارے بارے میں' }, hint: { en: 'Registration, mission, values, principal', ur: 'رجسٹریشن، مشن، اقدار، پرنسپل' }, group: G.page },
    { to: '/academics', title: { en: 'Academics', ur: 'تعلیم' }, hint: { en: 'Classes, subjects, school day, calendar', ur: 'کلاسیں، مضامین، اسکول کا دن، کیلنڈر' }, group: G.page },
    { to: '/facilities', title: { en: 'Campus & facilities', ur: 'اسکول اور سہولیات' }, hint: { en: 'Labs, library, ground, transport', ur: 'لیبز، لائبریری، میدان، ٹرانسپورٹ' }, group: G.page },
    { to: '/admissions', title: { en: 'Admissions', ur: 'داخلے' }, hint: { en: 'Apply online, documents, steps', ur: 'آن لائن درخواست، کاغذات، مراحل' }, group: G.page },
    { to: '/admission-form', title: { en: 'Printable admission form', ur: 'پرنٹ کے لیے داخلہ فارم' }, hint: { en: 'A4 form to fill by hand', ur: 'ہاتھ سے بھرنے کے لیے اے فور فارم' }, group: G.page },
    { to: '/contact', title: { en: 'Contact & directions', ur: 'رابطہ اور راستہ' }, hint: { en: 'Phone, WhatsApp, map, address', ur: 'فون، واٹس ایپ، نقشہ، پتہ' }, group: G.page },
    { to: '/careers', title: { en: 'Teach with us', ur: 'ہمارے ساتھ پڑھائیں' }, hint: { en: 'Teaching jobs, send your CV', ur: 'تدریسی ملازمتیں، سی وی بھیجیں' }, group: G.page },
  ];
  const faqs = FAQS.map((f) => ({ to: '/about#faq', title: f.q, hint: f.a, group: G.faq }));
  const facilities = FACILITIES.map((f) => ({ to: '/facilities', title: f.name, hint: f.blurb, group: G.facility }));
  const stages = STAGES.map((s) => ({ to: '/academics', title: s.name, hint: s.classes, group: G.stage }));
  const calendar = SCHOOL_YEAR.flatMap((m) => m.items.map((it) => ({
    to: '/academics#calendar', title: it.text, hint: m.name, group: G.calendar,
  })));
  const notices = NOTICES.map((n) => ({ to: '/#notices', title: n.title, hint: n.body, group: G.notice }));
  return [...pages, ...faqs, ...stages, ...facilities, ...notices, ...calendar];
}

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[ً-ٟ]/g, '');

const SUGGEST: Bi[] = [
  { en: 'fees', ur: 'فیس' }, { en: 'transport', ur: 'ٹرانسپورٹ' }, { en: 'exams', ur: 'امتحان' }, { en: 'timings', ur: 'اوقات' }, { en: 'library', ur: 'لائبریری' },
];

/** Search button + dialog. Opens with the button, Ctrl/⌘+K, or "/". */
const SiteSearch: React.FC<{ className?: string; label?: boolean }> = ({ className = '', label = false }) => {
  const { t } = useLang();
  const navigate = useNavigate();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const index = useMemo(buildIndex, []);

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index
      .map((e) => {
        const title = norm(`${e.title.en} ${e.title.ur}`);
        const all = `${title} ${norm(`${e.hint.en} ${e.hint.ur}`)}`;
        if (!words.every((w) => all.includes(w))) return null;
        const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0) + (e.group === G.page ? 1 : 0);
        return { e, score };
      })
      .filter((x): x is { e: Entry; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.e);
  }, [q, index]);

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    setQ(''); setActive(0);
    d.showModal();
    window.setTimeout(() => input.current?.focus(), 30);
  };
  const close = () => dialog.current?.close();
  const go = (e: Entry) => { close(); navigate(e.to); };

  // keyboard shortcuts: Ctrl/⌘+K anywhere, "/" when not typing. Only the header instance listens.
  useEffect(() => {
    if (label) return;
    const onKey = (ev: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((ev.target as HTMLElement)?.tagName ?? '');
      if ((ev.key === 'k' && (ev.metaKey || ev.ctrlKey)) || (ev.key === '/' && !typing)) {
        ev.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [label]); // eslint-disable-line react-hooks/exhaustive-deps

  const onInputKey = (ev: React.KeyboardEvent) => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (ev.key === 'ArrowUp') { ev.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (ev.key === 'Enter' && results[active]) { ev.preventDefault(); go(results[active]); }
  };

  return (
    <>
      <button type="button" className={`search-btn ${className}`} onClick={open} aria-label={t({ en: 'Search the site', ur: 'ویب سائٹ میں تلاش کریں' })} title={t({ en: 'Search (Ctrl + K)', ur: 'تلاش (Ctrl + K)' })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        {label && <span className="search-btn__label">{t({ en: 'Search the site', ur: 'ویب سائٹ میں تلاش' })}</span>}
      </button>

      <dialog ref={dialog} className="search" onClick={(e) => { if (e.target === dialog.current) close(); }} aria-label={t({ en: 'Search the site', ur: 'ویب سائٹ میں تلاش' })}>
        <div className="search__box paper">
          <div className="search__bar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
            <input
              ref={input}
              type="search"
              value={q}
              onChange={(e) => { setQ(e.target.value); setActive(0); }}
              onKeyDown={onInputKey}
              placeholder={t({ en: 'Search fees, exams, transport, library…', ur: 'فیس، امتحان، ٹرانسپورٹ، لائبریری تلاش کریں…' })}
              aria-label={t({ en: 'Search', ur: 'تلاش' })}
              aria-controls="search-results"
              aria-activedescendant={results[active] ? `sr-${active}` : undefined}
              role="combobox"
              aria-expanded={results.length > 0}
              autoComplete="off"
            />
            <button type="button" className="search__close" onClick={close}>{t({ en: 'Close', ur: 'بند کریں' })}</button>
          </div>

          {!q.trim() && (
            <div className="search__suggest">
              <span className="hand">{t({ en: 'Try:', ur: 'آزمائیں:' })}</span>
              {SUGGEST.map((s) => <button type="button" key={s.en} className="chip" onClick={() => { setQ(t(s)); input.current?.focus(); }}>{t(s)}</button>)}
            </div>
          )}

          {q.trim() && (
            <ul id="search-results" className="search__results" role="listbox" aria-label={t({ en: 'Results', ur: 'نتائج' })}>
              {results.length === 0 && (
                <li className="search__empty">{t({ en: 'Nothing found. Try another word, or ask us on WhatsApp.', ur: 'کچھ نہیں ملا۔ کوئی اور لفظ آزمائیں، یا واٹس ایپ پر پوچھیں۔' })}</li>
              )}
              {results.map((r, i) => (
                <li
                  key={`${r.to}-${r.title.en}`}
                  id={`sr-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`search__item ${i === active ? 'is-active' : ''}`}
                  style={{ '--i': i } as React.CSSProperties}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                >
                  <span className="search__group">{t(r.group)}</span>
                  <span className="search__text"><strong>{t(r.title)}</strong><small>{t(r.hint)}</small></span>
                </li>
              ))}
            </ul>
          )}
          <p className="search__keys" aria-hidden="true">↑ ↓ · Enter · Esc</p>
        </div>
      </dialog>
    </>
  );
};

export default SiteSearch;
