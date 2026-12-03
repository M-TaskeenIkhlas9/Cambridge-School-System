import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import LiveTimetable from './LiveTimetable';
import Doodle from './Doodle';
import Crest from './Crest';
import { useLang } from '../i18n/lang';
import { celebrate } from './celebrate';
import './Hero.css';

const TITLE = {
  en: ['A school where', 'your child is', 'known by name.'],
  ur: ['ایک ایسا اسکول', 'جہاں آپ کا بچہ', 'نام سے پہچانا جائے۔'],
};

const Hero: React.FC = () => {
  const { t, lang } = useLang();
  const [name, setName] = useState('');
  const stamp = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [l1, l2, l3] = t(TITLE);
  // "Try it": the headline rewrites itself with the visitor's own child's name
  const child = name.replace(/\s+/g, ' ').trim();
  const written = <span className="hero__name">{child}</span>;
  const line2 = !child ? l2 : lang === 'ur' ? <>جہاں {written}</> : <>{written} is</>;
  const goldStar = () => {
    const el = stamp.current;
    setFlipped((f) => !f); // a 3D coin: the crest is on the back
    if (!el || reduceMotion) return;
    celebrate(el, 22);
  };
  return (
  <section className="hero paper margin-line" aria-labelledby="hero-title">
    {/* paper plane drifting across the page, along a dotted trail */}
    <svg className="hero__flight" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path id="flight" className="hero__trail" d="M-40 380 C 200 330, 300 150, 470 190 S 760 330, 930 170 S 1150 70, 1260 40" />
      {!reduceMotion && (
        <g className="hero__plane">
          <g transform="translate(-22 -22)">
            <path d="M4 22 44 6 32 42 22 28Z" fill="#fff" stroke="#14254a" strokeWidth="2" strokeLinejoin="round" />
            <path d="M22 28 44 6M22 28l-2 10 6-6" fill="none" stroke="#14254a" strokeWidth="2" strokeLinejoin="round" />
          </g>
          <animateMotion dur="7s" begin="0.4s" fill="freeze" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.3 0 0.2 1">
            <mpath href="#flight" />
          </animateMotion>
          <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.9;1" dur="7s" begin="0.4s" fill="freeze" />
        </g>
      )}
    </svg>

    <Doodle name="star" color="gold" className="doodle--hide-sm" style={{ top: '14%', insetInlineStart: '48%', width: 46 }} />
    <Doodle name="aplus" color="red" className="doodle--hide-sm" style={{ bottom: '9%', insetInlineStart: '40%', width: 52 }} />

    <div className="wrap hero__grid">
      <div className="hero__copy">
        <p className="hero__eyebrow eyebrow">
          {t({ en: 'Admissions open · Session 2027–28', ur: 'داخلے جاری ہیں · سیشن 2027–28' })}
          <svg viewBox="0 0 60 40" aria-hidden="true"><path d="M4 6c18 2 34 10 44 28m0 0-1-12m1 12-11-4" /></svg>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">{l1}</span>
          <span className="hero__line">{line2}</span>
          <span className="hero__line hero__known">
            {l3}
            <svg className="hero__underline" viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 16C70 6 170 4 316 12" />
              <path d="M30 21c80-6 160-7 260-3" />
            </svg>
          </span>
        </h1>

        <p className="hero__lead">
          {t({
            en: 'Playgroup to Matric in Muridke. Strong English, maths and science, Islamic values every day, and teachers who notice when your child needs a little extra help.',
            ur: 'مریدکے میں پلے گروپ سے میٹرک تک۔ مضبوط انگریزی، ریاضی اور سائنس، ہر روز اسلامی اقدار، اور ایسے اساتذہ جو فوراً محسوس کر لیتے ہیں کہ کب آپ کے بچے کو تھوڑی سی اضافی مدد چاہیے۔',
          })}
        </p>

        <div className="hero__actions">
          <Link to="/admissions" className="btn btn-gold">{t({ en: 'Apply for admission', ur: 'داخلے کی درخواست دیں' })} <Icon name="arrow" /></Link>
          <Link to="/contact" className="btn btn-ghost">{t({ en: 'Book a campus visit', ur: 'اسکول دیکھنے آئیں' })}</Link>
        </div>

        <label className="hero__try">
          <span className="hero__try-label hand">{t({ en: 'Try it: type your child’s name', ur: 'آزمائیں: اپنے بچے کا نام لکھیں' })}</span>
          <input
            type="text"
            value={name}
            maxLength={16}
            autoComplete="off"
            spellCheck={false}
            placeholder={t({ en: 'e.g. Ayesha', ur: 'مثلاً عائشہ' })}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <p className="hero__urdu" lang="ur" dir="rtl">علم روشنی ہے</p>
        <p className="hero__urdu-en hand" lang="en" dir="ltr">“Knowledge is light”</p>
      </div>

      <div className="hero__side">
        <div className="hero__stamp" ref={stamp} aria-hidden="true" onClick={goldStar} title={t({ en: 'Tap for a gold star', ur: 'سنہری ستارے کے لیے ٹیپ کریں' })}>
          <div className={`coin ${flipped ? 'is-flipped' : ''}`}>
            <div className="coin__face coin__front">
              <svg viewBox="0 0 120 120" direction="ltr">
                <defs><path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
                <circle cx="60" cy="60" r="56" />
                <text><textPath href="#ring">PLAYGROUP · PRIMARY · MIDDLE · MATRIC · </textPath></text>
              </svg>
              <span className="hero__stamp-core">★</span>
            </div>
            <div className="coin__face coin__back"><Crest /></div>
          </div>
        </div>
        <LiveTimetable />
      </div>
    </div>
  </section>
  );
};

export default Hero;
