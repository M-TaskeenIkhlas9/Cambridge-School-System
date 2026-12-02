import React from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import { MarkedText, useLang } from '../i18n/lang';
import './Pages.css';

const NotFoundPage: React.FC = () => {
  const { t } = useLang();
  return (
    <main id="main">
      <PageHead
        doodle="swirl"
        eyebrow={t({ en: 'Page not found', ur: 'صفحہ نہیں ملا' })}
        title={<MarkedText parts={t({ en: ['This page has gone ', 'out to play', ''], ur: ['یہ صفحہ ', 'کھیلنے', ' چلا گیا ہے'] })} />}
        lead={t({
          en: 'The link may be old or typed slightly wrong. Everything you need is one tap away.',
          ur: 'ہو سکتا ہے لنک پرانا ہو یا تھوڑا غلط لکھا گیا ہو۔ آپ کی ضرورت کی ہر چیز بس ایک ٹیپ دور ہے۔',
        })}
      >
        <div className="not-found__actions">
          <Link to="/" className="btn btn-gold">{t({ en: 'Go to the homepage', ur: 'ہوم پیج پر جائیں' })}</Link>
          <Link to="/admissions" className="btn btn-ghost">{t({ en: 'Apply for admission', ur: 'داخلے کی درخواست دیں' })}</Link>
        </div>
      </PageHead>
    </main>
  );
};

export default NotFoundPage;
