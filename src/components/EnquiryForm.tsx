import React, { useState } from 'react';
import Icon from './Icon';
import { CLASS_OPTIONS, SCHOOL, whatsappLink } from '../data/school';
import { useLang } from '../i18n/lang';
import { celebrate } from './celebrate';
import ShareSchool from './ShareSchool';
import './EnquiryForm.css';

type Mode = 'admission' | 'contact';

const EMPTY = { parent: '', child: '', phone: '', klass: '', previous: '', message: '' };

const L = {
  parent: { en: 'Parent or guardian name', ur: 'والدین یا سرپرست کا نام' },
  phone: { en: 'Phone or WhatsApp number', ur: 'فون یا واٹس ایپ نمبر' },
  phoneHint: { en: '10 to 15 digits, e.g. 0300 1234567', ur: '10 سے 15 ہندسے، مثلاً 0300 1234567' },
  child: { en: 'Student’s name', ur: 'طالب علم کا نام' },
  klass: { en: 'Applying for', ur: 'کس کلاس میں داخلہ' },
  choose: { en: 'Choose a class', ur: 'کلاس منتخب کریں' },
  previous: { en: 'Previous school', ur: 'پچھلا اسکول' },
  ifAny: { en: '(if any)', ur: '(اگر ہو)' },
  anything: { en: 'Anything we should know?', ur: 'کوئی اور بات جو ہمیں معلوم ہونی چاہیے؟' },
  optional: { en: '(optional)', ur: '(اختیاری)' },
  message: { en: 'Your message', ur: 'آپ کا پیغام' },
  phAdmission: { en: 'Transport needed, siblings at Cambridge, questions about fees…', ur: 'ٹرانسپورٹ کی ضرورت، کیمبرج میں بہن بھائی، فیس کے بارے میں سوال…' },
  phContact: { en: 'Ask about fees, transport, timings or anything else.', ur: 'فیس، ٹرانسپورٹ، اوقات یا کسی بھی بات کے بارے میں پوچھیں۔' },
  sendAdmission: { en: 'Send application on WhatsApp', ur: 'واٹس ایپ پر درخواست بھیجیں' },
  sendContact: { en: 'Send on WhatsApp', ur: 'واٹس ایپ پر بھیجیں' },
  hint: { en: 'Opens WhatsApp with your details filled in. Nothing is sent until you press send.', ur: 'واٹس ایپ آپ کی تفصیلات کے ساتھ کھلے گا۔ جب تک آپ خود بھیجنے کا بٹن نہ دبائیں، کچھ نہیں جائے گا۔' },
  readyAdmission: { en: 'Your application is ready in WhatsApp', ur: 'آپ کی درخواست واٹس ایپ میں تیار ہے' },
  readyContact: { en: 'Your message is ready in WhatsApp', ur: 'آپ کا پیغام واٹس ایپ میں تیار ہے' },
  readyBody: {
    en: ['Press ', 'send', ' in WhatsApp and our office will reply during school hours. If WhatsApp didn’t open, call us on '],
    ur: ['واٹس ایپ میں ', 'بھیجیں', ' دبائیں، ہمارا آفس اسکول کے اوقات میں جواب دے گا۔ اگر واٹس ایپ نہیں کھلا تو ہمیں اس نمبر پر فون کریں: '],
  },
  againAdmission: { en: 'Fill another application', ur: 'ایک اور درخواست بھریں' },
  againContact: { en: 'Write another message', ur: 'ایک اور پیغام لکھیں' },
};

/** Lines of the WhatsApp message, in the language the parent is reading. */
const MSG = {
  applyHello: { en: 'Assalam o Alaikum, I would like to apply for admission.', ur: 'السلام علیکم، داخلے کی درخواست درج ذیل ہے:' },
  parent: { en: 'Parent/guardian: ', ur: 'والدین/سرپرست: ' },
  student: { en: 'Student: ', ur: 'طالب علم: ' },
  klass: { en: 'Class: ', ur: 'کلاس: ' },
  previous: { en: 'Previous school: ', ur: 'پچھلا اسکول: ' },
  phone: { en: 'Phone: ', ur: 'فون: ' },
  note: { en: 'Note: ', ur: 'نوٹ: ' },
  hello: { en: 'Assalam o Alaikum,', ur: 'السلام علیکم،' },
};

/**
 * The school has no backend yet, so the form composes a WhatsApp message to the
 * school office with everything filled in. Parents just press send.
 */
const EnquiryForm: React.FC<{ mode: Mode }> = ({ mode }) => {
  const { t } = useLang();
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const isAdmission = mode === 'admission';

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const klass = CLASS_OPTIONS.find((c) => c.en === f.klass);
    const lines: string[] = isAdmission
      ? ([
          t(MSG.applyHello),
          t(MSG.parent) + f.parent,
          t(MSG.student) + f.child,
          t(MSG.klass) + (klass ? t(klass) : f.klass),
          f.previous && t(MSG.previous) + f.previous,
          t(MSG.phone) + f.phone,
          f.message && t(MSG.note) + f.message,
        ].filter(Boolean) as string[])
      : [t(MSG.hello), f.message, '', `${f.parent} · ${f.phone}`];
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
    celebrate(e.currentTarget.querySelector('button[type="submit"]'), 20);
    setSent(true);
  };

  if (sent) {
    const [a, b, c] = t(L.readyBody);
    return (
      <div className="enq enq--done card" role="status">
        <svg className="enq__tick" viewBox="0 0 48 40" aria-hidden="true"><path d="M5 22c5 4 9 8 12 13C24 20 32 10 44 4" /></svg>
        <h3>{t(isAdmission ? L.readyAdmission : L.readyContact)}</h3>
        <p>{a}<strong>{b}</strong>{c}<a href={SCHOOL.phoneHref} dir="ltr">{SCHOOL.phoneDisplay}</a>.</p>
        <button type="button" className="btn btn-ghost" onClick={() => { setF(EMPTY); setSent(false); }}>
          {t(isAdmission ? L.againAdmission : L.againContact)}
        </button>
        {isAdmission && <ShareSchool />}
      </div>
    );
  }

  return (
    <form className="enq card" onSubmit={submit}>
      <span className="enq__tape" aria-hidden="true" />
      <div className="form-grid">
        <div className="field">
          <label htmlFor="parent">{t(L.parent)}</label>
          <input id="parent" required autoComplete="name" value={f.parent} onChange={set('parent')} />
        </div>
        <div className="field">
          <label htmlFor="phone">{t(L.phone)}</label>
          <input id="phone" type="tel" dir="ltr" required inputMode="tel" autoComplete="tel" placeholder="03xx xxxxxxx" pattern="[0-9+\s-]{10,15}" title={t(L.phoneHint)} value={f.phone} onChange={set('phone')} />
        </div>
        {isAdmission && (
          <>
            <div className="field">
              <label htmlFor="child">{t(L.child)}</label>
              <input id="child" required value={f.child} onChange={set('child')} />
            </div>
            <div className="field">
              <label htmlFor="klass">{t(L.klass)}</label>
              <select id="klass" required value={f.klass} onChange={set('klass')}>
                <option value="" disabled>{t(L.choose)}</option>
                {CLASS_OPTIONS.map((c) => <option key={c.en} value={c.en}>{t(c)}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="previous">{t(L.previous)} <span className="opt">{t(L.ifAny)}</span></label>
              <input id="previous" value={f.previous} onChange={set('previous')} />
            </div>
          </>
        )}
        <div className="field full">
          <label htmlFor="message">{isAdmission ? <>{t(L.anything)} <span className="opt">{t(L.optional)}</span></> : t(L.message)}</label>
          <textarea id="message" required={!isAdmission} value={f.message} onChange={set('message')}
            placeholder={t(isAdmission ? L.phAdmission : L.phContact)} />
        </div>
      </div>
      <div className="enq__foot">
        <button type="submit" className="btn btn-wa"><Icon name="whatsapp" /> {t(isAdmission ? L.sendAdmission : L.sendContact)}</button>
        <p className="enq__hint">{t(L.hint)}</p>
      </div>
    </form>
  );
};

export default EnquiryForm;
