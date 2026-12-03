import React from 'react';
import { Link } from 'react-router-dom';
import Crest from '../components/Crest';
import Icon from '../components/Icon';
import { CLASS_OPTIONS, DOCUMENTS, SCHOOL } from '../data/school';
import { useLang } from '../i18n/lang';
import './PrintForm.css';

/* Every label is printed in both languages, like most admission forms in Punjab. */
const STUDENT: [string, string][] = [
  ['Student’s name', 'طالب علم کا نام'],
  ['Date of birth', 'تاریخ پیدائش'],
  ['B-Form number', 'ب فارم نمبر'],
  ['Previous school', 'پچھلا اسکول'],
  ['Last class passed', 'آخری پاس کردہ کلاس'],
];
const GUARDIAN: [string, string][] = [
  ['Father’s / guardian’s name', 'والد / سرپرست کا نام'],
  ['CNIC number', 'شناختی کارڈ نمبر'],
  ['Occupation', 'پیشہ'],
  ['Phone', 'فون'],
  ['WhatsApp', 'واٹس ایپ'],
  ['Home address', 'گھر کا پتہ'],
];

const Line: React.FC<{ en: string; ur: string; wide?: boolean }> = ({ en, ur, wide }) => (
  <div className={`pf__line ${wide ? 'pf__line--wide' : ''}`}>
    <span className="pf__label">{en}<span lang="ur" dir="rtl">{ur}</span></span>
    <span className="pf__blank" />
  </div>
);

/** A printable paper admission form, for parents who prefer to fill one by hand. */
const PrintFormPage: React.FC = () => {
  const { t } = useLang();
  return (
    <main id="main" className="pf-page">
      <div className="pf-tools wrap">
        <Link to="/admissions" className="pf-tools__back"><Icon name="arrow" /> {t({ en: 'Back to admissions', ur: 'داخلے کے صفحے پر واپس' })}</Link>
        <p>{t({ en: 'Print this form, fill it by hand and bring it to the school office with the documents.', ur: 'یہ فارم پرنٹ کریں، ہاتھ سے بھریں اور کاغذات کے ساتھ اسکول آفس لے آئیں۔' })}</p>
        <button type="button" className="btn btn-gold" onClick={() => window.print()}>
          {t({ en: 'Print or save as PDF', ur: 'پرنٹ کریں یا پی ڈی ایف بنائیں' })}
        </button>
      </div>

      <article className="pf" lang="en" dir="ltr" aria-label="Admission form">
        <header className="pf__head">
          <Crest className="pf__crest" />
          <div className="pf__school">
            <h1>The Cambridge School System Muridke</h1>
            <p>{SCHOOL.address.en} · {SCHOOL.phoneDisplay} · Regd. No. {SCHOOL.regNo}</p>
          </div>
          <div className="pf__photo">Paste photo<span lang="ur" dir="rtl">تصویر</span></div>
        </header>
        <h2 className="pf__title">Admission Form <span lang="ur" dir="rtl">داخلہ فارم</span><small>Session 2027–28</small></h2>

        <section className="pf__block">
          <h3>Student <span lang="ur" dir="rtl">طالب علم</span></h3>
          {STUDENT.map(([en, ur]) => <Line key={en} en={en} ur={ur} />)}
          <div className="pf__choices">
            <span className="pf__label">Class applied for<span lang="ur" dir="rtl">کس کلاس میں داخلہ</span></span>
            <ul>{CLASS_OPTIONS.map((c) => <li key={c.en}><span className="pf__box" />{c.en}</li>)}</ul>
          </div>
        </section>

        <section className="pf__block">
          <h3>Parent / guardian <span lang="ur" dir="rtl">والدین / سرپرست</span></h3>
          {GUARDIAN.map(([en, ur]) => <Line key={en} en={en} ur={ur} wide={en === 'Home address'} />)}
          <div className="pf__choices pf__choices--inline">
            <span className="pf__label">School transport needed?<span lang="ur" dir="rtl">اسکول ٹرانسپورٹ چاہیے؟</span></span>
            <ul><li><span className="pf__box" />Yes · ہاں</li><li><span className="pf__box" />No · نہیں</li></ul>
          </div>
        </section>

        <section className="pf__block">
          <h3>Documents attached <span lang="ur" dir="rtl">منسلک کاغذات</span></h3>
          <ul className="pf__docs">{DOCUMENTS.map((d) => <li key={d.en}><span className="pf__box" />{d.en}</li>)}</ul>
        </section>

        <p className="pf__declare">
          I confirm the information above is correct, and I agree to follow the rules of the school.
          <span lang="ur" dir="rtl">میں تصدیق کرتا / کرتی ہوں کہ اوپر دی گئی معلومات درست ہیں اور اسکول کے قواعد کی پابندی کروں گا / گی۔</span>
        </p>
        <div className="pf__sign">
          <Line en="Parent’s signature" ur="والدین کے دستخط" />
          <Line en="Date" ur="تاریخ" />
        </div>

        <section className="pf__office">
          <h3>For office use only <span lang="ur" dir="rtl">صرف دفتری استعمال کے لیے</span></h3>
          <div className="pf__office-grid">
            <Line en="Admission no." ur="داخلہ نمبر" />
            <Line en="Assessment result" ur="جائزے کا نتیجہ" />
            <Line en="Class allotted" ur="الاٹ شدہ کلاس" />
            <Line en="Principal’s signature" ur="پرنسپل کے دستخط" />
          </div>
        </section>
      </article>
    </main>
  );
};

export default PrintFormPage;
