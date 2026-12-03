import React, { useEffect, useRef, useState } from 'react';
import PageHead from '../components/PageHead';
import EnquiryForm from '../components/EnquiryForm';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { Journey } from '../components/HomeSections';
import Faq from '../components/Faq';
import SessionCountdown from '../components/SessionCountdown';
import { Link } from 'react-router-dom';
import { DOCUMENTS, SCHOOL } from '../data/school';
import { MarkedText, useLang } from '../i18n/lang';
import { celebrate } from '../components/celebrate';
import './Pages.css';

const AdmissionsPage: React.FC = () => {
  const { t } = useLang();
  const [have, setHave] = useState<boolean[]>(() => DOCUMENTS.map(() => false));
  const done = have.filter(Boolean).length;
  const total = DOCUMENTS.length;
  const countRef = useRef<HTMLParagraphElement>(null);
  // every document ticked: a burst of gold stars from the counter
  useEffect(() => { if (done === total) celebrate(countRef.current, 24); }, [done, total]);

  return (
    <main id="main">
      <PageHead
        doodle="rocket"
        eyebrow={t({ en: 'Admissions · Session 2027–28', ur: 'داخلے · سیشن 2027–28' })}
        title={<MarkedText parts={t({ en: ['Join the Cambridge ', 'family', ''], ur: ['کیمبرج ', 'فیملی', ' کا حصہ بنیں'] })} />}
        lead={t({
          en: 'Applying takes about five minutes. Send us the form, and the admission office will call you to arrange the assessment and a campus visit.',
          ur: 'درخواست دینے میں تقریباً پانچ منٹ لگتے ہیں۔ فارم بھیجیں، داخلہ آفس آپ کو فون کر کے جائزے اور اسکول کے دورے کا وقت طے کرے گا۔',
        })}
      >
        <SessionCountdown />
      </PageHead>

      <section className="section" aria-labelledby="apply-title">
        <div className="wrap apply">
          <div className="apply__side">
            <Reveal>
              <span className="eyebrow">{t({ en: 'Before you visit', ur: 'آنے سے پہلے' })}</span>
              <h2 id="apply-title" className="section-title apply__title">{t({ en: 'Documents checklist', ur: 'کاغذات کی فہرست' })}</h2>
              <p className="apply__sub">{t({
                en: 'Tick off what you already have. Bring the rest on admission day.',
                ur: 'جو کاغذات آپ کے پاس ہیں ان پر نشان لگائیں۔ باقی داخلے کے دن ساتھ لے آئیں۔',
              })}</p>
            </Reveal>
            <Reveal delay={100} className="docs card paper">
              <ul>
                {DOCUMENTS.map((d, i) => (
                  <li key={d.en}>
                    <label className={have[i] ? 'is-checked' : ''}>
                      <input type="checkbox" checked={have[i]} onChange={() => setHave((h) => h.map((v, j) => (j === i ? !v : v)))} />
                      <span className="docs__box" aria-hidden="true"><Icon name="check" /></span>
                      <span className="docs__text">{t(d)}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <p ref={countRef} className={`docs__count hand ${done === total ? 'is-done' : ''}`} aria-live="polite">
                {done === total
                  ? t({ en: 'All set! See you soon.', ur: 'سب تیار! جلد ملاقات ہو گی۔' })
                  : t({ en: `${done} of ${total} ready`, ur: `${total} میں سے ${done} تیار` })}
              </p>
            </Reveal>
            <Reveal delay={150} className="apply__paper">
              <Link to="/admission-form" className="paper-link">
                <span className="paper-link__sheet" aria-hidden="true"><i /><i /><i /><i /></span>
                <span>
                  <strong>{t({ en: 'Prefer paper?', ur: 'کاغذ پر بھرنا چاہتے ہیں؟' })}</strong>
                  {t({ en: 'Print the admission form and fill it by hand', ur: 'داخلہ فارم پرنٹ کریں اور ہاتھ سے بھریں' })}
                </span>
                <Icon name="arrow" />
              </Link>
            </Reveal>
            <Reveal delay={200} className="apply__call">
              <Icon name="phone" />
              <p>
                {t({ en: 'Prefer to talk? Call the admission office on ', ur: 'بات کرنا چاہتے ہیں؟ داخلہ آفس کو اس نمبر پر فون کریں: ' })}
                <a href={SCHOOL.phoneHref} dir="ltr">{SCHOOL.phoneDisplay}</a>{t({ en: ', ', ur: '، ' })}{t(SCHOOL.officeHours)}{t({ en: '.', ur: '۔' })}
              </p>
            </Reveal>
          </div>
          <div className="apply__form">
            <Reveal><h2 className="apply__formtitle">{t({ en: 'Admission form', ur: 'داخلہ فارم' })}</h2></Reveal>
            <Reveal delay={120}><EnquiryForm mode="admission" /></Reveal>
          </div>
        </div>
      </section>

      <div className="section-gap" />
      <Journey />
      <Faq />
    </main>
  );
};

export default AdmissionsPage;
