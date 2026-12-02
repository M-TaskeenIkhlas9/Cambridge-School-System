import React, { useState } from 'react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { CATEGORY_LABEL, FACILITIES, FacilityCategory } from '../data/school';
import { Bi, MarkedText, useLang } from '../i18n/lang';
import './Pages.css';

type Cat = 'all' | FacilityCategory;
const CATS: Cat[] = ['all', 'learning', 'play', 'care'];
const ALL: Bi = { en: 'All', ur: 'سب' };

const SAFETY: Bi<string[]> = {
  en: ['Guarded gate with a visitor register', 'Staff on duty at break and dismissal', 'First aid on campus', 'Registered drivers for school transport', 'Separate areas for the youngest children'],
  ur: ['گیٹ پر گارڈ اور آنے والوں کا رجسٹر', 'بریک اور چھٹی کے وقت عملہ ڈیوٹی پر', 'اسکول میں ابتدائی طبی امداد', 'اسکول ٹرانسپورٹ کے لیے رجسٹرڈ ڈرائیور', 'سب سے چھوٹے بچوں کے لیے الگ جگہ'],
};

const FacilitiesPage: React.FC = () => {
  const { t } = useLang();
  const [cat, setCat] = useState<Cat>('all');
  const list = cat === 'all' ? FACILITIES : FACILITIES.filter((f) => f.category === cat);

  return (
    <main id="main">
      <PageHead
        doodle="atom"
        eyebrow={t({ en: 'Our campus', ur: 'ہمارا اسکول' })}
        title={<MarkedText parts={t({ en: ['A campus built for ', 'curious', ' children'], ur: ['', 'جستجو', ' کرنے والے بچوں کے لیے بنا اسکول'] })} />}
        lead={t({
          en: 'Labs to experiment in, a library to get lost in, ground to run on, and a safe place to pray. Here is what’s inside our gates.',
          ur: 'تجربوں کے لیے لیبز، کتابوں میں کھو جانے کے لیے لائبریری، دوڑنے کے لیے میدان، اور نماز کے لیے محفوظ جگہ۔ یہ ہے وہ سب جو ہمارے گیٹ کے اندر ہے۔',
        })}
      />
      <section className="section" aria-labelledby="fac-title">
        <div className="wrap">
          <h2 id="fac-title" className="sr-only">{t({ en: 'Facilities', ur: 'سہولیات' })}</h2>
          <div className="chips" role="group" aria-label={t({ en: 'Filter facilities', ur: 'سہولیات چھانٹیں' })}>
            {CATS.map((c) => (
              <button key={c} type="button" className={`chip ${cat === c ? 'is-active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
                {t(c === 'all' ? ALL : CATEGORY_LABEL[c])}
              </button>
            ))}
          </div>
          <ul className="fac-grid">
            {list.map((f, i) => (
              <li key={f.key} className="fac card" style={{ '--i': i } as React.CSSProperties}>
                <div className={`fac__art tone-${FACILITIES.indexOf(f) % 4}`}>
                  {f.image ? <img src={f.image} alt={t(f.name)} loading="lazy" /> : <Icon name={f.icon} />}
                  <span className="fac__cat">{t(CATEGORY_LABEL[f.category])}</span>
                </div>
                <div className="fac__body">
                  <h3>{t(f.name)}</h3>
                  <p>{t(f.blurb)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section safety" aria-labelledby="safety-title">
        <div className="wrap split">
          <Reveal className="split__copy">
            <span className="eyebrow">{t({ en: 'Safety first', ur: 'حفاظت سب سے پہلے' })}</span>
            <h2 id="safety-title" className="section-title">{t({ en: 'You drop them off. We take it from there.', ur: 'آپ بچوں کو چھوڑ جائیں، باقی ہم سنبھال لیں گے۔' })}</h2>
            <p className="lead">{t({
              en: 'Children are only handed over to parents or registered drivers. If anything happens during the day, you hear from us straight away.',
              ur: 'بچے صرف والدین یا رجسٹرڈ ڈرائیوروں کے حوالے کیے جاتے ہیں۔ دن میں کچھ بھی ہو، آپ کو فوراً اطلاع دی جاتی ہے۔',
            })}</p>
          </Reveal>
          <ul className="checklist">
            {t(SAFETY).map((item, i) => (
              <Reveal as="li" key={item} delay={i * 90}><Icon name="check" /> {item}</Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default FacilitiesPage;
