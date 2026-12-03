import React, { useId, useState } from 'react';
import { FAQS, whatsappLink } from '../data/school';
import { useLang } from '../i18n/lang';
import Icon from './Icon';
import Reveal from './Reveal';
import './Faq.css';

/** Questions parents ask, as an accordion. One open at a time. */
const Faq: React.FC<{ limit?: number }> = ({ limit }) => {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  const base = useId();
  const items = limit ? FAQS.slice(0, limit) : FAQS;

  return (
    <section id="faq" className="section faq paper" aria-labelledby={`${base}-title`}>
      <div className="wrap faq__wrap">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'Questions parents ask', ur: 'والدین کے سوالات' })}</span>
          <h2 id={`${base}-title`} className="section-title">{t({ en: 'Before you ask, here are the answers', ur: 'پوچھنے سے پہلے، یہ رہے جواب' })}</h2>
          <p className="lead">{t({ en: 'Still unsure? Send us your question on WhatsApp.', ur: 'پھر بھی کوئی سوال ہے؟ واٹس ایپ پر پوچھ لیں۔' })}</p>
          <a className="btn btn-wa faq__wa" href={whatsappLink(t({ en: 'Assalam o Alaikum, I have a question.', ur: 'السلام علیکم، میرا ایک سوال ہے۔' }))} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /> {t({ en: 'Ask on WhatsApp', ur: 'واٹس ایپ پر پوچھیں' })}
          </a>
        </div>
        <ul className="faq__list">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q.en} delay={i * 60} className={`faq__item card ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{t(f.q)}</span>
                    <span className="faq__plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} className="faq__answer" inert={!isOpen || undefined}>
                  <div><p>{t(f.a)}</p></div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Faq;
