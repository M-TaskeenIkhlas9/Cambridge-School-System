import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/lang';
import './ScrollExtras.css';

/**
 * Two scroll companions:
 *  - a pencil line across the top that writes itself as you read down the page
 *  - a paper plane that appears further down and flies you back to the top
 */
const ScrollExtras: React.FC = () => {
  const { t } = useLang();
  const bar = useRef<HTMLDivElement>(null);
  const [showPlane, setShowPlane] = useState(false);
  const [flying, setFlying] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.current?.style.setProperty('--p', p.toFixed(4));
      setShowPlane(window.scrollY > window.innerHeight * 1.2);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const flyUp = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { window.scrollTo({ top: 0 }); return; }
    setFlying(true);
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 260);
    window.setTimeout(() => setFlying(false), 1100);
  };

  return (
    <>
      <div className="scroll-pencil" ref={bar} aria-hidden="true">
        <span className="scroll-pencil__line" />
        <span className="scroll-pencil__tip" />
      </div>
      <button
        type="button"
        className={`to-top ${showPlane ? 'is-shown' : ''} ${flying ? 'is-flying' : ''}`}
        onClick={flyUp}
        aria-label={t({ en: 'Back to top', ur: 'اوپر جائیں' })}
        tabIndex={showPlane ? 0 : -1}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M6 26 42 8 30 42 22 30Z" fill="#fff" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22 30 42 8M22 30l-1 9 6-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
};

export default ScrollExtras;
