import React from 'react';
import { useInView } from './Reveal';
import Doodle from './Doodle';
import { NOTICES, NOTICE_LABEL } from '../data/school';
import { useLang } from '../i18n/lang';
import './NoticeBoard.css';

/** Today's date in Pakistan as YYYY-MM-DD, so notices expire on local time. */
const todayPK = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi' }).format(new Date());

const NoticeBoard: React.FC = () => {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLUListElement>(0.2);
  const today = todayPK();
  const live = NOTICES.filter((n) => n.until >= today).slice(0, 6);
  if (live.length === 0) return null;

  return (
    <section id="notices" className="section notices" aria-labelledby="notices-title">
      <Doodle name="sparkle" className="notices__doodle-a" color="gold" />
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'What’s happening', ur: 'کیا ہو رہا ہے' })}</span>
          <h2 id="notices-title" className="section-title">{t({ en: 'Notice board', ur: 'نوٹس بورڈ' })}</h2>
        </div>
        <div className="cork">
          <ul ref={ref} className={`cork__notes ${inView ? 'is-in' : ''}`}>
            {live.map((n, i) => (
              <li
                key={n.title.en}
                className={`note note--${n.kind}`}
                style={{ '--i': i, '--r': `${[-2.5, 1.8, -1.2, 2.6, -1.8, 1.2][i % 6]}deg` } as React.CSSProperties}
              >
                <span className="note__pin" aria-hidden="true" />
                <p className="note__kind">{t(NOTICE_LABEL[n.kind])}</p>
                <h3 className="note__title">{t(n.title)}</h3>
                <p className="note__body">{t(n.body)}</p>
                <p className="note__date hand">{t(n.date)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default NoticeBoard;
