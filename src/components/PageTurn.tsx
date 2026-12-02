import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './PageTurn.css';

/**
 * Notebook page-turn between routes: a ruled sheet flips away from its left
 * edge, revealing the new page, which settles in underneath.
 * Skipped on first load and for visitors who prefer reduced motion.
 */
const PageTurn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setTurn((t) => t + 1);
  }, [pathname]);

  return (
    <>
      <div key={`page-${pathname}`} className={turn ? 'page-settle' : undefined}>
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
