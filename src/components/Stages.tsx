import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { STAGES } from '../data/school';
import { useLang } from '../i18n/lang';
import { useInView } from './Reveal';
import Icon from './Icon';
import Doodle from './Doodle';
import './Stages.css';

const MIN_AGE = 3, MAX_AGE = 16;
const EARLY = [
  { en: 'Playgroup', ur: 'پلے گروپ' },
  { en: 'Nursery', ur: 'نرسری' },
  { en: 'Prep', ur: 'پریپ' },
];
/** The class a child usually joins at a given age (Pakistani school system). */
function classFor(age: number) {
  if (age <= 5) return { stage: 0, label: EARLY[age - 3] };
  const n = Math.min(10, age - 5);
  return { stage: n <= 5 ? 1 : n <= 8 ? 2 : 3, label: { en: `Class ${n}`, ur: `کلاس ${n}` } };
}

/** Four pencils that grow taller from Early Years to Matric. */
const Stages: React.FC<{ showLink?: boolean }> = ({ showLink = true }) => {
  const { t } = useLang();
  const [active, setActive] = useState(1);
  const [age, setAge] = useState<number | null>(null);
  const pick = (a: number) => { setAge(a); setActive(classFor(a).stage); };
  const fit = age === null ? null : classFor(age);
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const stage = STAGES[active];

  return (
    <section className="section stages" aria-labelledby="stages-title">
      <Doodle name="atom" style={{ top: '9%', insetInlineEnd: '9%', width: 74 }} className="doodle--hide-sm" />
      <Doodle name="rocket" color="red" style={{ top: '30%', insetInlineEnd: '30%', width: 50 }} className="doodle--hide-sm" />
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'From the first crayon to the board exam', ur: 'پہلی کریون سے بورڈ کے امتحان تک' })}</span>
          <h2 id="stages-title" className="section-title">{t({ en: 'Growing up at Cambridge', ur: 'کیمبرج میں پروان چڑھنا' })}</h2>
          <p className="lead">{t({
            en: 'One school for every stage, so your child keeps the same friends, the same values and teachers who already know them.',
            ur: 'ہر مرحلے کے لیے ایک ہی اسکول، تاکہ آپ کے بچے کے دوست، اقدار اور اساتذہ وہی رہیں جو اسے پہلے سے جانتے ہیں۔',
          })}</p>
        </div>

        <div className="stages__layout">
          <div className="stages__side">
          <div className="age-ruler">
            <label htmlFor="age-range" className="age-ruler__q hand">{t({ en: 'How old is your child?', ur: 'آپ کے بچے کی عمر کتنی ہے؟' })}</label>
            <div className="age-ruler__track">
              <input
                id="age-range"
                type="range"
                min={MIN_AGE}
                max={MAX_AGE}
                step={1}
                value={age ?? 7}
                className={age === null ? 'is-idle' : ''}
                aria-valuetext={fit ? `${age} · ${t(fit.label)}` : undefined}
                onChange={(e) => pick(Number(e.target.value))}
                onClick={(e) => pick(Number((e.target as HTMLInputElement).value))}
              />
              <ol className="age-ruler__ticks" aria-hidden="true">
                {Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, i) => (
                  <li key={i} className={age === i + MIN_AGE ? 'is-on' : ''}><span>{i + MIN_AGE}</span></li>
                ))}
              </ol>
            </div>
            <p className="age-ruler__answer" aria-live="polite">
              {fit
                ? <>{t({ en: `At ${age}, your child would usually join `, ur: `${age} سال کی عمر میں بچہ عموماً ` })}<strong key={age}>{t(fit.label)}</strong>{t({ en: '.', ur: ' میں داخل ہوتا ہے۔' })}</>
                : t({ en: 'Slide the ruler to see which class fits.', ur: 'پیمانہ کھسکائیں اور دیکھیں کون سی کلاس موزوں ہے۔' })}
            </p>
          </div>
          <div ref={ref} className={`stages__pencils ${inView ? 'is-in' : ''}`} role="tablist" aria-label={t({ en: 'School stages', ur: 'اسکول کے مراحل' })}>
            {STAGES.map((s, i) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={active === i}
                aria-controls="stage-panel"
                id={`stage-tab-${s.key}`}
                className={`pencil pencil--${i} ${active === i ? 'is-active' : ''}`}
                style={{ '--h': `${46 + i * 18}%`, '--i': i } as React.CSSProperties}
                onClick={() => setActive(i)}
              >
                <span className="pencil__body">
                  <span className="pencil__tip" aria-hidden="true" />
                  <span className="pencil__eraser" aria-hidden="true" />
                </span>
                <span className="pencil__label">
                  <strong>{t(s.name)}</strong>
                  <small>{t(s.classes)}</small>
                </span>
              </button>
            ))}
          </div>
          </div>

          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${stage.key}`} className="stages__panel card paper" key={stage.key}>
            <p className="stages__ages hand">{t(stage.ages)}</p>
            <h3 className="stages__name">{t(stage.name)}</h3>
            <p className="stages__classes">{t(stage.classes)}</p>
            <p className="stages__focus">{t(stage.focus)}</p>
            <ul className="stages__subjects" aria-label={t({ en: 'Subjects', ur: 'مضامین' })}>
              {t(stage.subjects).map((sub, i) => (
                <li key={sub} style={{ '--i': i } as React.CSSProperties}>{sub}</li>
              ))}
            </ul>
            {showLink && (
              <Link to="/academics" className="stages__more">{t({ en: 'See every class and subject', ur: 'ہر کلاس اور مضمون دیکھیں' })} <Icon name="arrow" /></Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stages;
