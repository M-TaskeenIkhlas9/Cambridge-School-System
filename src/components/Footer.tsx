import React from 'react';
import { Link } from 'react-router-dom';
import Crest from './Crest';
import Icon from './Icon';
import ShareSchool from './ShareSchool';
import { SCHOOL, whatsappLink } from '../data/school';
import { useLang } from '../i18n/lang';
import './Footer.css';

const Footer: React.FC = () => {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="footer__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 40c180-30 360-30 540-8s360 30 540 6 270-30 360-18v40H0Z" /></svg>
      </div>
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <Crest className="footer__crest" />
            <div lang="en" dir="ltr">
              <p className="footer__name">Cambridge</p>
              <p className="footer__sub">School System · Muridke</p>
            </div>
          </div>
          <p className="footer__urdu" lang="ur" dir="rtl">علم روشنی ہے</p>
          <p className="footer__tag">{t({
            en: 'Knowledge is light. Playgroup to Matric, right here in Muridke.',
            ur: 'پلے گروپ سے میٹرک تک، یہیں مریدکے میں۔',
          })}</p>
          <ShareSchool className="footer__share" />
        </div>

        <div>
          <h2 className="footer__title">{t({ en: 'Explore', ur: 'مزید دیکھیں' })}</h2>
          <ul className="footer__links">
            <li><Link to="/about">{t({ en: 'About the school', ur: 'اسکول کا تعارف' })}</Link></li>
            <li><Link to="/academics">{t({ en: 'Classes & subjects', ur: 'کلاسیں اور مضامین' })}</Link></li>
            <li><Link to="/facilities">{t({ en: 'Our campus', ur: 'ہمارا اسکول' })}</Link></li>
            <li><Link to="/admissions">{t({ en: 'Admissions', ur: 'داخلے' })}</Link></li>
            <li><Link to="/contact">{t({ en: 'Visit us', ur: 'ملنے آئیں' })}</Link></li>
            <li><Link to="/admission-form">{t({ en: 'Printable admission form', ur: 'پرنٹ کے لیے داخلہ فارم' })}</Link></li>
            <li><Link to="/careers">{t({ en: 'Teach with us', ur: 'ہمارے ساتھ پڑھائیں' })}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{t({ en: 'Talk to us', ur: 'ہم سے بات کریں' })}</h2>
          <ul className="footer__contact">
            <li><Icon name="phone" /><a href={SCHOOL.phoneHref} dir="ltr">{SCHOOL.phoneDisplay}</a></li>
            <li><Icon name="whatsapp" /><a href={whatsappLink(t({
              en: 'Assalam o Alaikum, I would like to know about admissions.',
              ur: 'السلام علیکم، مجھے داخلوں کے بارے میں معلومات چاہییں۔',
            }))} target="_blank" rel="noreferrer">{t({ en: 'Message on WhatsApp', ur: 'واٹس ایپ پر پیغام بھیجیں' })}</a></li>
            <li><Icon name="pin" /><span>{t(SCHOOL.address)}</span></li>
            <li><Icon name="facebook" /><a href={SCHOOL.facebook} target="_blank" rel="noreferrer">{t({ en: 'Facebook page', ur: 'فیس بک پیج' })}</a></li>
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{t({ en: 'Timings', ur: 'اوقات' })}</h2>
          <ul className="footer__contact">
            <li><Icon name="clock" /><span>{t({ en: 'School: ', ur: 'اسکول: ' })}{t(SCHOOL.schoolHours)}</span></li>
            <li><Icon name="clock" /><span>{t({ en: 'Office: ', ur: 'آفس: ' })}{t(SCHOOL.officeHours)}</span></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} {t(SCHOOL.name)} {t(SCHOOL.town)} · {t({ en: `Regd. No. ${SCHOOL.regNo}`, ur: `رجسٹریشن نمبر ${SCHOOL.regNo}` })}</p>
        <p className="hand">{t({ en: 'Made with care for our students ✎', ur: 'اپنے طلبہ کے لیے محبت سے بنایا گیا ✎' })}</p>
      </div>
    </footer>
  );
};

export default Footer;
