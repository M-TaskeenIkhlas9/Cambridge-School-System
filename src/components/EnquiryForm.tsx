import React, { useState } from 'react';
import Icon from './Icon';
import { CLASS_OPTIONS, SCHOOL, whatsappLink } from '../data/school';
import './EnquiryForm.css';

type Mode = 'admission' | 'contact';

const EMPTY = { parent: '', child: '', phone: '', klass: '', previous: '', message: '' };

/**
 * The school has no backend yet, so the form composes a WhatsApp message to the
 * school office with everything filled in. Parents just press send.
 */
const EnquiryForm: React.FC<{ mode: Mode }> = ({ mode }) => {
  const [f, setF] = useState(EMPTY);
  const [sent, setSent] = useState(false);
  const isAdmission = mode === 'admission';

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines: string[] = isAdmission
      ? ([
          'Assalam o Alaikum, I would like to apply for admission.',
          `Parent/guardian: ${f.parent}`,
          `Student: ${f.child}`,
          `Class: ${f.klass}`,
          f.previous && `Previous school: ${f.previous}`,
          `Phone: ${f.phone}`,
          f.message && `Note: ${f.message}`,
        ].filter(Boolean) as string[])
      : ['Assalam o Alaikum,', f.message, '', `${f.parent} · ${f.phone}`];
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  };

  if (sent) {
    return (
      <div className="enq enq--done card" role="status">
        <svg className="enq__tick" viewBox="0 0 48 40" aria-hidden="true"><path d="M5 22c5 4 9 8 12 13C24 20 32 10 44 4" /></svg>
        <h3>{isAdmission ? 'Your application is ready in WhatsApp' : 'Your message is ready in WhatsApp'}</h3>
        <p>Press <strong>send</strong> in WhatsApp and our office will reply during school hours. If WhatsApp didn’t open, call us on{' '}
          <a href={SCHOOL.phoneHref}>{SCHOOL.phoneDisplay}</a>.</p>
        <button type="button" className="btn btn-ghost" onClick={() => { setF(EMPTY); setSent(false); }}>
          {isAdmission ? 'Fill another application' : 'Write another message'}
        </button>
      </div>
    );
  }

  return (
    <form className="enq card" onSubmit={submit}>
      <span className="enq__tape" aria-hidden="true" />
      <div className="form-grid">
        <div className="field">
          <label htmlFor="parent">Parent or guardian name</label>
          <input id="parent" required autoComplete="name" value={f.parent} onChange={set('parent')} />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone or WhatsApp number</label>
          <input id="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="03xx xxxxxxx" pattern="[0-9+\s-]{10,15}" title="10 to 15 digits, e.g. 0300 1234567" value={f.phone} onChange={set('phone')} />
        </div>
        {isAdmission && (
          <>
            <div className="field">
              <label htmlFor="child">Student’s name</label>
              <input id="child" required value={f.child} onChange={set('child')} />
            </div>
            <div className="field">
              <label htmlFor="klass">Applying for</label>
              <select id="klass" required value={f.klass} onChange={set('klass')}>
                <option value="" disabled>Choose a class</option>
                {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="previous">Previous school <span className="opt">(if any)</span></label>
              <input id="previous" value={f.previous} onChange={set('previous')} />
            </div>
          </>
        )}
        <div className="field full">
          <label htmlFor="message">{isAdmission ? <>Anything we should know? <span className="opt">(optional)</span></> : 'Your message'}</label>
          <textarea id="message" required={!isAdmission} value={f.message} onChange={set('message')}
            placeholder={isAdmission ? 'Transport needed, siblings at Cambridge, questions about fees…' : 'Ask about fees, transport, timings or anything else.'} />
        </div>
      </div>
      <div className="enq__foot">
        <button type="submit" className="btn btn-wa"><Icon name="whatsapp" /> {isAdmission ? 'Send application on WhatsApp' : 'Send on WhatsApp'}</button>
        <p className="enq__hint">Opens WhatsApp with your details filled in. Nothing is sent until you press send.</p>
      </div>
    </form>
  );
};

export default EnquiryForm;
