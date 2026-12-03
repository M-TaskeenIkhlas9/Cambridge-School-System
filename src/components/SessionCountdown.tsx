import React, { useEffect, useState } from 'react';
import { SESSION_START } from '../data/school';
import { useLang } from '../i18n/lang';
import './SessionCountdown.css';

function daysUntil(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  const start = Date.UTC(y, m - 1, d);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((start - today) / 86400000);
}

/** Flip-card counter: days left until the new session starts. Hidden once it has started. */
const SessionCountdown: React.FC = () => {
  const { t } = useLang();
  const target = daysUntil(SESSION_START);
  const [shown, setShown] = useState(target);

  // count up to the real number once, like a flip clock settling
  useEffect(() => {
    if (target <= 0 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setShown(target); return; }
    let n = Math.max(0, target - 24);
    setShown(n);
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= target) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, [target]);

  if (target <= 0) return null;
  const digits = String(shown).padStart(3, '0').split('');
  const [y, m, d] = SESSION_START.split('-').map(Number);
  const date = new Date(y, m - 1, d).toLocaleDateString(t({ en: 'en-GB', ur: 'ur-PK' }), { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="countdown" role="timer" aria-label={t({ en: `${target} days until the new session starts on ${date}`, ur: `نیا سیشن ${date} کو شروع ہو رہا ہے، ${target} دن باقی` })}>
      <div className="countdown__digits" aria-hidden="true" dir="ltr">
        {digits.map((c, i) => <span key={`${i}-${c}`} className="countdown__digit">{c}</span>)}
      </div>
      <p className="countdown__text" aria-hidden="true">
        <strong>{t({ en: 'days to go', ur: 'دن باقی' })}</strong>
        <span>{t({ en: `New session starts ${date}`, ur: `نیا سیشن ${date} سے` })}</span>
      </p>
    </div>
  );
};

export default SessionCountdown;
