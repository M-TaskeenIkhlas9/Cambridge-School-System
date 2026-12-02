import React from 'react';
import PageHead from '../components/PageHead';
import EnquiryForm from '../components/EnquiryForm';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { VisitUs } from '../components/HomeSections';
import { SCHOOL, whatsappLink } from '../data/school';
import { MarkedText, useLang } from '../i18n/lang';
import './Pages.css';

const ContactPage: React.FC = () => {
  const { t } = useLang();
  return (
    <main id="main">
      <PageHead
        doodle="heart"
        eyebrow={t({ en: 'Contact', ur: 'رابطہ' })}
        title={<MarkedText parts={t({ en: ['Ask us ', 'anything', ''], ur: ['ہم سے ', 'کچھ بھی', ' پوچھیں'] })} />}
        lead={t({
          en: 'Fees, transport, timings or a question about your child. Call, send a WhatsApp, or write to us below.',
          ur: 'فیس، ٹرانسپورٹ، اوقات یا اپنے بچے کے بارے میں کوئی سوال۔ فون کریں، واٹس ایپ کریں، یا نیچے لکھ کر بھیجیں۔',
        })}
      />
      <section className="section" aria-labelledby="ways-title">
        <div className="wrap">
          <h2 id="ways-title" className="sr-only">{t({ en: 'Ways to reach us', ur: 'ہم سے رابطے کے طریقے' })}</h2>
          <ul className="ways">
            <Reveal as="li" className="way card">
              <a href={SCHOOL.phoneHref}>
                <span className="way__icon"><Icon name="phone" /></span>
                <span className="way__label">{t({ en: 'Call the office', ur: 'آفس فون کریں' })}</span>
                <span className="way__value" dir="ltr">{SCHOOL.phoneDisplay}</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={100} className="way card">
              <a href={whatsappLink(t({ en: 'Assalam o Alaikum, I have a question.', ur: 'السلام علیکم، میرا ایک سوال ہے۔' }))} target="_blank" rel="noreferrer">
                <span className="way__icon way__icon--wa"><Icon name="whatsapp" /></span>
                <span className="way__label">{t({ en: 'WhatsApp us', ur: 'واٹس ایپ کریں' })}</span>
                <span className="way__value">{t({ en: 'Usually replies the same day', ur: 'عموماً اسی دن جواب' })}</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={200} className="way card">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapQuery)}`} target="_blank" rel="noreferrer">
                <span className="way__icon"><Icon name="pin" /></span>
                <span className="way__label">{t({ en: 'Visit the campus', ur: 'اسکول تشریف لائیں' })}</span>
                <span className="way__value">{t(SCHOOL.address)}</span>
              </a>
            </Reveal>
          </ul>
          <div className="contact-form-wrap">
            <Reveal><h2 className="apply__formtitle">{t({ en: 'Write to us', ur: 'ہمیں لکھیں' })}</h2></Reveal>
            <Reveal delay={100}><EnquiryForm mode="contact" /></Reveal>
          </div>
        </div>
      </section>
      <VisitUs />
    </main>
  );
};

export default ContactPage;
