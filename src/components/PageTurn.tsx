import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n/lang';
import './PageTurn.css';

/**
 * Notebook page-turn between routes and when the language changes: a ruled
 * sheet flips away from its binding edge (left in English, right in Urdu),
 * revealing the new page, which settles in underneath.
 * Skipped on first load and for visitors who prefer reduced motion.
 */
const PageTurn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { lang } = useLang();
  const first = useRef(true);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setTurn((t) => t + 1);
  }, [pathname, lang]);

  return (
    <>
      <div key={`page-${pathname}-${lang}`} className={turn ? 'page-settle' : undefined}>
        {children}
      </div>
      {turn > 0 && (
        <div key={`sheet-${turn}`} className="page-sheet" aria-hidden="true" onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) (e.currentTarget as HTMLElement).style.display = 'none';
        }}>
          <div className="page-sheet__paper paper" />
        </div>
      )}
    </>
  );
};

export default PageTurn;
