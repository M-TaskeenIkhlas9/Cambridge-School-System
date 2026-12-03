import React, { useState } from 'react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { SCHOOL, whatsappLink } from '../data/school';
import { Bi, MarkedText, useLang } from '../i18n/lang';
import { celebrate } from '../components/celebrate';
import './Pages.css';

const ROLES: { name: Bi; note: Bi }[] = [
  { name: { en: 'Early years teacher', ur: 'ابتدائی جماعتوں کی ٹیچر' }, note: { en: 'Playgroup, Nursery and Prep', ur: 'پلے گروپ، نرسری اور پریپ' } },
  { name: { en: 'Primary class teacher', ur: 'پرائمری کلاس ٹیچر' }, note: { en: 'Class 1 to 5', ur: 'کلاس 1 سے 5' } },
  { name: { en: 'Science teacher', ur: 'سائنس ٹیچر' }, note: { en: 'Physics, Chemistry, Biology', ur: 'فزکس، کیمسٹری، بیالوجی' } },
  { name: { en: 'Maths teacher', ur: 'ریاضی ٹیچر' }, note: { en: 'Middle and Matric', ur: 'مڈل اور میٹرک' } },
  { name: { en: 'English teacher', ur: 'انگریزی ٹیچر' }, note: { en: 'Reading, writing and speaking', ur: 'پڑھنا، لکھنا اور بولنا' } },
  { name: { en: 'Computer teacher', ur: 'کمپیوٹر ٹیچر' }, note: { en: 'Lab classes and Matric Computer group', ur: 'لیب اور میٹرک کمپیوٹر گروپ' } },
  { name: { en: 'Islamiat & Nazra teacher', ur: 'اسلامیات اور ناظرہ ٹیچر' }, note: { en: 'Values, Quran and Urdu', ur: 'اخلاق، قرآن اور اردو' } },
];

const WHAT: Bi[] = [
  { en: 'You enjoy children and are patient with them', ur: 'آپ کو بچوں سے لگاؤ ہے اور آپ ان کے ساتھ صبر سے پیش آتے ہیں' },
  { en: 'You explain clearly and check that everyone understood', ur: 'آپ واضح سمجھاتے ہیں اور دیکھتے ہیں کہ سب کو سمجھ آیا' },
  { en: 'You keep parents informed and copies checked', ur: 'آپ والدین کو باخبر رکھتے ہیں اور کاپیاں چیک کرتے ہیں' },
  { en: 'You are punctual and set a good example', ur: 'آپ وقت کے پابند ہیں اور اچھی مثال بنتے ہیں' },
];

const CareersPage: React.FC = () => {
  const { t } = useLang();
  const [f, setF] = useState({ name: '', role: '', qual: '', exp: '', phone: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((v) => ({ ...v, [k]: e.target.value }));

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      t({ en: 'Assalam o Alaikum, I would like to apply for a teaching post.', ur: 'السلام علیکم، میں تدریسی عہدے کے لیے درخواست دینا چاہتا / چاہتی ہوں۔' }),
      t({ en: 'Name: ', ur: 'نام: ' }) + f.name,
      t({ en: 'Post: ', ur: 'عہدہ: ' }) + f.role,
      t({ en: 'Qualification: ', ur: 'تعلیم: ' }) + f.qual,
      t({ en: 'Experience: ', ur: 'تجربہ: ' }) + f.exp,
      t({ en: 'Phone: ', ur: 'فون: ' }) + f.phone,
      t({ en: 'I will send my CV in this chat.', ur: 'میں اپنی سی وی اسی چیٹ میں بھیج رہا / رہی ہوں۔' }),
    ];
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
    celebrate(e.currentTarget.querySelector('button[type="submit"]'), 18);
  };

  return (
    <main id="main">
      <PageHead
        doodle="bulb"
        eyebrow={t({ en: 'Careers', ur: 'ملازمتیں' })}
        title={<MarkedText parts={t({ en: ['Teach with ', 'us', ''], ur: ['ہمارے ساتھ ', 'پڑھائیں', ''] })} />}
        lead={t({
          en: 'Good teachers are the heart of a good school. If you love teaching and live in or near Muridke, we would like to hear from you.',
          ur: 'اچھے اساتذہ ہی اچھے اسکول کی جان ہوتے ہیں۔ اگر آپ کو پڑھانا پسند ہے اور آپ مریدکے یا اس کے قریب رہتے ہیں تو ہم آپ سے ضرور سننا چاہیں گے۔',
        })}
      />

      <section className="section" aria-labelledby="roles-title">
        <div className="wrap careers">
          <div>
            <Reveal className="section-head">
              <span className="eyebrow">{t({ en: 'Posts we hire for', ur: 'جن عہدوں پر بھرتی ہوتی ہے' })}</span>
              <h2 id="roles-title" className="section-title">{t({ en: 'Who we look for', ur: 'ہمیں کن کی تلاش ہے' })}</h2>
              <p className="lead">{t({
                en: 'Openings change through the year. Send your details anyway and we keep every CV on file for the next opening.',
                ur: 'سال بھر میں آسامیاں بدلتی رہتی ہیں۔ پھر بھی اپنی تفصیل بھیجیں، ہم ہر سی وی اگلی آسامی کے لیے محفوظ رکھتے ہیں۔',
              })}</p>
            </Reveal>
            <ul className="roles">
              {ROLES.map((r, i) => (
                <Reveal as="li" key={r.name.en} delay={i * 60} className="role">
                  <strong>{t(r.name)}</strong>
                  <span>{t(r.note)}</span>
                </Reveal>
              ))}
            </ul>
            <h3 className="careers__sub">{t({ en: 'You will fit in if…', ur: 'آپ ہمارے ساتھ خوش رہیں گے اگر…' })}</h3>
            <ul className="checklist">
              {WHAT.map((w, i) => <Reveal as="li" key={w.en} delay={i * 80}><Icon name="check" /> {t(w)}</Reveal>)}
            </ul>
          </div>

          <Reveal delay={150} className="careers__form-wrap">
            <form className="enq card" onSubmit={send}>
              <span className="enq__tape" aria-hidden="true" />
              <h2 className="apply__formtitle">{t({ en: 'Send your details', ur: 'اپنی تفصیل بھیجیں' })}</h2>
              <div className="form-grid">
                <div className="field full">
                  <label htmlFor="c-name">{t({ en: 'Full name', ur: 'پورا نام' })}</label>
                  <input id="c-name" required autoComplete="name" value={f.name} onChange={set('name')} />
                </div>
                <div className="field full">
                  <label htmlFor="c-role">{t({ en: 'Post', ur: 'عہدہ' })}</label>
                  <select id="c-role" required value={f.role} onChange={set('role')}>
                    <option value="" disabled>{t({ en: 'Choose a post', ur: 'عہدہ منتخب کریں' })}</option>
                    {ROLES.map((r) => <option key={r.name.en} value={t(r.name)}>{t(r.name)}</option>)}
                    <option value={t({ en: 'Other', ur: 'دیگر' })}>{t({ en: 'Other', ur: 'دیگر' })}</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-qual">{t({ en: 'Qualification', ur: 'تعلیم' })}</label>
                  <input id="c-qual" required placeholder={t({ en: 'e.g. MSc, B.Ed', ur: 'مثلاً ایم ایس سی، بی ایڈ' })} value={f.qual} onChange={set('qual')} />
                </div>
                <div className="field">
                  <label htmlFor="c-exp">{t({ en: 'Teaching experience', ur: 'تدریسی تجربہ' })}</label>
                  <input id="c-exp" required placeholder={t({ en: 'e.g. 2 years', ur: 'مثلاً 2 سال' })} value={f.exp} onChange={set('exp')} />
                </div>
                <div className="field full">
                  <label htmlFor="c-phone">{t({ en: 'Phone or WhatsApp number', ur: 'فون یا واٹس ایپ نمبر' })}</label>
                  <input id="c-phone" type="tel" dir="ltr" required inputMode="tel" autoComplete="tel" placeholder="03xx xxxxxxx" pattern="[0-9+\s-]{10,15}" value={f.phone} onChange={set('phone')} />
                </div>
              </div>
              <div className="enq__foot">
                <button type="submit" className="btn btn-wa"><Icon name="whatsapp" /> {t({ en: 'Send on WhatsApp', ur: 'واٹس ایپ پر بھیجیں' })}</button>
                <p className="enq__hint">{t({
                  en: `Opens WhatsApp to the school office (${SCHOOL.phoneDisplay}). Attach your CV in the same chat.`,
                  ur: `اسکول آفس (${SCHOOL.phoneDisplay}) کا واٹس ایپ کھلے گا۔ اپنی سی وی اسی چیٹ میں بھیج دیں۔`,
                })}</p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default CareersPage;
