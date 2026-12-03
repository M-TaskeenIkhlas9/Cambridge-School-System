import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Crest from './Crest';
import Icon from './Icon';
import SiteSearch from './SiteSearch';
import { SCHOOL } from '../data/school';
import { Bi, useLang } from '../i18n/lang';
import './Header.css';

const LINKS: { to: string; label: Bi }[] = [
  { to: '/', label: { en: 'Home', ur: 'ہوم' } },
  { to: '/about', label: { en: 'About', ur: 'تعارف' } },
  { to: '/academics', label: { en: 'Academics', ur: 'تعلیم' } },
  { to: '/facilities', label: { en: 'Campus', ur: 'سہولیات' } },
  { to: '/admissions', label: { en: 'Admissions', ur: 'داخلے' } },
  { to: '/contact', label: { en: 'Contact', ur: 'رابطہ' } },
];

const APPLY: Bi = { en: 'Apply now', ur: 'داخلہ لیں' };

/** English ⇄ اردو. Shows the language you can switch to, written in that language. */
export const LangSwitch: React.FC<{ className?: string; tabIndex?: number }> = ({ className = '', tabIndex }) => {
  const { lang, setLang } = useLang();
  const toUrdu = lang === 'en';
  return (
    <button
      type="button"
      className={`lang-switch ${className}`}
      onClick={() => setLang(toUrdu ? 'ur' : 'en')}
      title={toUrdu ? 'Read this site in Urdu' : 'یہ ویب سائٹ انگریزی میں پڑھیں'}
      tabIndex={tabIndex}
    >
      <span className="lang-switch__globe" aria-hidden="true">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.3-3.8-8.5S9.4 5.9 12 3.5Z" /></svg>
      </span>
      {toUrdu
        ? <span className="lang-switch__label lang-switch__label--ur" lang="ur">اردو</span>
        : <span className="lang-switch__label" lang="en">English</span>}
    </button>
  );
};

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLang();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{t({ en: 'Skip to content', ur: 'مواد پر جائیں' })}</a>
      <div className="wrap site-header__row">
        <Link to="/" className="brand">
          <Crest className="brand__crest" />
          {/* the name is the school's logo, so it stays in English in both languages */}
          <span className="brand__text" lang="en" dir="ltr">
            <span className="brand__name">Cambridge</span>
            <span className="brand__sub">School System · Muridke</span>
          </span>
        </Link>

        <nav className="nav" aria-label={t({ en: 'Main', ur: 'مرکزی' })}>
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  {t(l.label)}
                  <svg className="nav__scribble" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 8c20-5 45-6 96-2" />
                  </svg>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__cta">
          <a href={SCHOOL.phoneHref} className="site-header__phone" dir="ltr" title={SCHOOL.phoneDisplay}>
            <Icon name="phone" /> <span className="site-header__num">{SCHOOL.phoneDisplay}</span>
          </a>
          <Link to="/admissions" className="btn btn-gold btn-sm">{t(APPLY)}</Link>
        </div>

        <SiteSearch className="search-btn--head" />
        <LangSwitch />

        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label={open ? t({ en: 'Close menu', ur: 'مینو بند کریں' }) : t({ en: 'Open menu', ur: 'مینو کھولیں' })}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <nav className="drawer__panel paper" onClick={(e) => e.stopPropagation()} aria-label={t({ en: 'Mobile', ur: 'موبائل مینو' })}>
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.to} style={{ '--i': i } as React.CSSProperties}>
                <NavLink to={l.to} end={l.to === '/'} tabIndex={open ? 0 : -1} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                  {t(l.label)}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="drawer__cta">
            <SiteSearch className="search-btn--wide" label />
            <Link to="/admissions" className="btn btn-gold" tabIndex={open ? 0 : -1}>{t(APPLY)} <Icon name="arrow" /></Link>
            <a href={SCHOOL.phoneHref} className="btn btn-ghost" tabIndex={open ? 0 : -1}><Icon name="phone" /> <span dir="ltr">{SCHOOL.phoneDisplay}</span></a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
