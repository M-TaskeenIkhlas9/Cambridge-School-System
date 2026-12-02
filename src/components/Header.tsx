import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Crest from './Crest';
import Icon from './Icon';
import { SCHOOL } from '../data/school';
import './Header.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/academics', label: 'Academics' },
  { to: '/facilities', label: 'Campus' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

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
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="wrap site-header__row">
        <Link to="/" className="brand" aria-label="Cambridge School System Muridke, home">
          <Crest className="brand__crest" />
          <span className="brand__text">
            <span className="brand__name">Cambridge</span>
            <span className="brand__sub">School System · Muridke</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  {l.label}
                  <svg className="nav__scribble" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 8c20-5 45-6 96-2" />
                  </svg>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__cta">
          <a href={SCHOOL.phoneHref} className="site-header__phone">
            <Icon name="phone" /> {SCHOOL.phoneDisplay}
          </a>
          <Link to="/admissions" className="btn btn-gold btn-sm">Apply now</Link>
        </div>

        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <nav className="drawer__panel paper" onClick={(e) => e.stopPropagation()} aria-label="Mobile">
          <ul>
            {LINKS.map((l, i) => (
              <li key={l.to} style={{ '--i': i } as React.CSSProperties}>
                <NavLink to={l.to} end={l.to === '/'} tabIndex={open ? 0 : -1} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="drawer__cta">
            <Link to="/admissions" className="btn btn-gold" tabIndex={open ? 0 : -1}>Apply now <Icon name="arrow" /></Link>
            <a href={SCHOOL.phoneHref} className="btn btn-ghost" tabIndex={open ? 0 : -1}><Icon name="phone" /> {SCHOOL.phoneDisplay}</a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
