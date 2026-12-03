import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal, { useInView } from './Reveal';
import Icon from './Icon';
import Doodle from './Doodle';
import { ADMISSION_STEPS, CLASS_OPTIONS, FACILITIES, IconName, PROMISES, SCHOOL, STAGES, whatsappLink } from '../data/school';
import { Bi, useLang } from '../i18n/lang';
import './HomeSections.css';

/* ---------- Proof strip: true numbers, counted up when they come into view ---------- */
const CountUp: React.FC<{ to: number; run: boolean }> = ({ to, run }) => {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (!run) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setN(to); return; }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1200);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, to]);
  return <>{n}</>;
};

export const ProofStrip: React.FC = () => {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLUListElement>(0.4);
  const stats: { n: number; label: Bi; sub: Bi }[] = [
    { n: CLASS_OPTIONS.length, label: { en: 'classes', ur: 'کلاسیں' }, sub: { en: 'Playgroup to Class 10', ur: 'پلے گروپ سے دہم تک' } },
    { n: STAGES.length, label: { en: 'stages, one school', ur: 'مراحل، ایک اسکول' }, sub: { en: 'No change of school till Matric', ur: 'میٹرک تک اسکول بدلنے کی ضرورت نہیں' } },
    { n: FACILITIES.length, label: { en: 'facilities', ur: 'سہولیات' }, sub: { en: 'Labs, library, ground and more', ur: 'لیبز، لائبریری، میدان اور مزید' } },
    { n: Number(SCHOOL.regNo), label: { en: 'registration no.', ur: 'رجسٹریشن نمبر' }, sub: { en: 'A registered school', ur: 'ایک رجسٹرڈ اسکول' } },
  ];
  return (
    <section className="proof" aria-label={t({ en: 'The school in numbers', ur: 'اسکول اعداد میں' })}>
      <ul ref={ref} className={`wrap proof__list ${inView ? 'is-in' : ''}`}>
        {stats.map((s, i) => (
          <li key={s.label.en} style={{ '--i': i } as React.CSSProperties}>
            <span className="proof__n" dir="ltr"><CountUp to={s.n} run={inView} /></span>
            <span className="proof__label">{t(s.label)}</span>
            <span className="proof__sub">{t(s.sub)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

/* ---------- Quick links for families already at Cambridge ---------- */
export const ParentLinks: React.FC = () => {
  const { t } = useLang();
  const links: { to: string; icon: IconName; label: Bi; sub: Bi; external?: boolean }[] = [
    { to: '/#notices', icon: 'board', label: { en: 'Notice board', ur: 'نوٹس بورڈ' }, sub: { en: 'Holidays, events, reminders', ur: 'چھٹیاں، تقریبات، یاددہانیاں' } },
    { to: '/#timetable', icon: 'clock', label: { en: 'Today’s timetable', ur: 'آج کا ٹائم ٹیبل' }, sub: { en: 'What’s on right now', ur: 'اس وقت کیا ہو رہا ہے' } },
    { to: '/academics#calendar', icon: 'star', label: { en: 'School calendar', ur: 'اسکول کیلنڈر' }, sub: { en: 'Exams and vacations', ur: 'امتحانات اور چھٹیاں' } },
    { to: '/about#faq', icon: 'chat', label: { en: 'Fees & payments', ur: 'فیس اور ادائیگی' }, sub: { en: 'Due by the 10th each month', ur: 'ہر ماہ 10 تاریخ تک' } },
    { to: '/admission-form', icon: 'book', label: { en: 'Forms to print', ur: 'پرنٹ کے لیے فارم' }, sub: { en: 'Admission form, A4', ur: 'داخلہ فارم، اے فور' } },
    { to: whatsappLink(t({ en: 'Assalam o Alaikum, I am a parent at Cambridge and have a question.', ur: 'السلام علیکم، میں کیمبرج کا والد / والدہ ہوں اور میرا ایک سوال ہے۔' })), icon: 'whatsapp', external: true,
      label: { en: 'Message the office', ur: 'آفس کو پیغام' }, sub: { en: 'Replies in school hours', ur: 'اسکول کے اوقات میں جواب' } },
  ];
  return (
    <section className="section parents" aria-labelledby="parents-title">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'Already a Cambridge parent?', ur: 'پہلے سے کیمبرج کے والدین ہیں؟' })}</span>
          <h2 id="parents-title" className="section-title">{t({ en: 'Everything you need, one tap away', ur: 'ضرورت کی ہر چیز، بس ایک ٹیپ پر' })}</h2>
        </div>
        <ul className="parents__grid">
          {links.map((l, i) => {
            const inner = (
              <>
                <span className="parents__icon"><Icon name={l.icon} /></span>
                <span className="parents__text"><strong>{t(l.label)}</strong><small>{t(l.sub)}</small></span>
                <Icon name="arrow" />
              </>
            );
            return (
              <Reveal as="li" key={l.label.en} delay={i * 70}>
                {l.external
                  ? <a className="parents__link" href={l.to} target="_blank" rel="noreferrer">{inner}</a>
                  : <Link className="parents__link" to={l.to}>{inner}</Link>}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

/* ---------- What parents can count on ---------- */
export const Promises: React.FC = () => {
  const { t } = useLang();
  const [before, marked, after] = t({ en: ['What you can ', 'count on', ''], ur: ['آپ کس بات پر ', 'بھروسہ', ' کر سکتے ہیں'] });
  return (
    <section className="section promises paper" aria-labelledby="promises-title">
      <Doodle name="heart" color="red" style={{ top: '11%', insetInlineStart: '16%', width: 48 }} className="doodle--hide-sm" />
      <Doodle name="swirl" style={{ top: '13%', insetInlineEnd: '15%', width: 70 }} className="doodle--hide-sm" />
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">{t({ en: 'For parents', ur: 'والدین کے لیے' })}</span>
          <h2 id="promises-title" className="section-title">{before}<Reveal as="span" className="mark-wrap"><span className="mark">{marked}</span></Reveal>{after}</h2>
        </div>
        <ul className="promises__grid">
          {PROMISES.map((p, i) => (
            <Reveal as="li" key={p.key} delay={i * 110} className="promise card">
              <span className="promise__icon"><Icon name={p.icon} /></span>
              <h3>{t(p.title)}</h3>
              <p>{t(p.body)}</p>
              <svg className="promise__tick" viewBox="0 0 48 40" aria-hidden="true"><path d="M5 22c5 4 9 8 12 13C24 20 32 10 44 4" /></svg>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

/* ---------- Campus polaroids ---------- */
export const CampusStrip: React.FC = () => {
  const { t, lang } = useLang();
  const track = useRef<HTMLUListElement>(null);
  // In right-to-left Urdu the strip runs the other way, so "forward" scrolls left.
  // 3D coverflow: each photo turns toward the middle of the strip as it slides past
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      el.querySelectorAll<HTMLElement>('.polaroid').forEach((p) => {
        const b = p.getBoundingClientRect();
        const cf = Math.max(-1, Math.min(1, (b.left + b.width / 2 - mid) / (r.width / 2)));
        p.style.setProperty('--cf', cf.toFixed(3));
        p.style.setProperty('--cfa', Math.abs(cf).toFixed(3));
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    el.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { el.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);
  const nudge = (dir: number) => track.current?.scrollBy({ left: dir * 300 * (lang === 'ur' ? -1 : 1), behavior: 'smooth' });
  // grab and drag the strip with a mouse, like sliding photos across a table (touch already swipes)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; e.currentTarget.classList.add('is-dragging'); e.currentTarget.setPointerCapture(e.pointerId); }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  };
  const onUp = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    drag.current = null;
    e.currentTarget.classList.remove('is-dragging');
    // a drag should not also count as a click on the "see the whole campus" link
    if (d?.moved) {
      const el = e.currentTarget;
      const block = (ev: Event) => ev.preventDefault();
      el.addEventListener('click', block, { capture: true });
      window.setTimeout(() => el.removeEventListener('click', block, { capture: true }), 0);
    }
  };
  return (
    <section className="section campus" aria-labelledby="campus-title">
      <Doodle name="star" color="gold" style={{ top: '12%', insetInlineStart: '42%', width: 40 }} className="doodle--hide-sm" />
      <div className="wrap campus__head">
        <div className="section-head">
          <span className="eyebrow">{t({ en: 'Take a peek', ur: 'ایک جھلک' })}</span>
          <h2 id="campus-title" className="section-title">{t({ en: 'Around the campus', ur: 'اسکول کی سیر' })}</h2>
        </div>
        <div className="campus__controls">
          <button type="button" onClick={() => nudge(-1)} aria-label={t({ en: 'Scroll back', ur: 'پیچھے' })}><Icon name="arrow" /></button>
          <button type="button" onClick={() => nudge(1)} aria-label={t({ en: 'Scroll forward', ur: 'آگے' })}><Icon name="arrow" /></button>
        </div>
      </div>
      <ul className="campus__track" ref={track} tabIndex={0} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} aria-label={t({ en: 'Campus facilities', ur: 'اسکول کی سہولیات' })}>
        {FACILITIES.map((f, i) => (
          <li key={f.key} className="polaroid" style={{ '--r': `${(i % 2 ? 1 : -1) * (1.2 + (i % 3) * .6)}deg` } as React.CSSProperties}>
            <span className="polaroid__tape" aria-hidden="true" />
            <div className={`polaroid__photo tone-${i % 4}`}>
              {f.image ? <img src={f.image} alt={t(f.name)} loading="lazy" /> : <Icon name={f.icon} />}
            </div>
            <p className="polaroid__cap hand">{t(f.name)}</p>
          </li>
        ))}
        <li className="polaroid polaroid--more">
          <Link to="/facilities">{t({ en: 'See the whole campus', ur: 'پورا اسکول دیکھیں' })} <Icon name="arrow" /></Link>
        </li>
      </ul>
    </section>
  );
};

/* ---------- Principal's letter ---------- */
export const PrincipalNote: React.FC = () => {
  const { t } = useLang();
  return (
    <section className="section letter-sec" aria-labelledby="letter-title">
      <div className="wrap">
        <Reveal className="letter paper margin-line card">
          <Doodle name="bulb" color="gold" style={{ top: '1.6rem', insetInlineEnd: '1.8rem', width: 54 }} />
          <span className="eyebrow">{t({ en: 'A note from the Principal', ur: 'پرنسپل کا پیغام' })}</span>
          <h2 id="letter-title" className="letter__title">{t({ en: 'Dear parents,', ur: 'محترم والدین،' })}</h2>
          <div className="letter__body">
            <p>{t({
              en: 'Choosing a school is one of the biggest decisions you make for your child. You want them to do well in exams, but you also want them to grow up honest, polite and confident.',
              ur: 'اسکول کا انتخاب ان بڑے فیصلوں میں سے ایک ہے جو آپ اپنے بچے کے لیے کرتے ہیں۔ آپ چاہتے ہیں کہ وہ امتحان میں اچھا کرے، مگر یہ بھی کہ وہ بڑا ہو کر ایماندار، بااخلاق اور پُراعتماد انسان بنے۔',
            })}</p>
            <p>{t({
              en: 'At Cambridge we take both jobs seriously. Our classes are small enough for teachers to notice who is quiet, who is struggling and who is ready for more. And our doors are always open, so please come and see us for yourself.',
              ur: 'کیمبرج میں ہم یہ دونوں ذمہ داریاں پوری سنجیدگی سے نبھاتے ہیں۔ ہماری کلاسیں اتنی چھوٹی ہیں کہ استاد دیکھ سکے کون خاموش ہے، کسے مشکل پیش آ رہی ہے اور کون آگے بڑھنے کے لیے تیار ہے۔ ہمارے دروازے ہمیشہ کھلے ہیں، اس لیے تشریف لائیں اور خود دیکھیں۔',
            })}</p>
          </div>
          <p className="letter__sign hand">{t({ en: 'The Principal', ur: 'پرنسپل' })}</p>
          <p className="letter__school">{t(SCHOOL.name)}{t({ en: ', ', ur: '، ' })}{t(SCHOOL.town)}</p>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- Admission journey ---------- */
export const Journey: React.FC = () => {
  const { t } = useLang();
  const { ref, inView } = useInView<HTMLOListElement>(0.25);
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="wrap">
        <Doodle name="crown" color="gold" style={{ top: '6%', insetInlineEnd: '18%', width: 58 }} className="doodle--hide-sm" />
        <div className="section-head center">
          <span className="eyebrow journey__eyebrow">{t({ en: 'Four simple steps', ur: 'چار آسان مرحلے' })}</span>
          <h2 id="journey-title" className="section-title">{t({ en: 'How admission works', ur: 'داخلہ کیسے ہوتا ہے' })}</h2>
        </div>
        <ol ref={ref} className={`journey__steps ${inView ? 'is-in' : ''}`}>
          <svg className="journey__path" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M40 30 C 200 -10, 300 70, 500 30 S 800 -10, 960 30" />
          </svg>
          {ADMISSION_STEPS.map((s, i) => (
            <li key={s.title.en} className="step" style={{ '--i': i } as React.CSSProperties}>
              <span className="step__num">{i + 1}</span>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ol>
        <Reveal className="journey__cta">
          <Link to="/admissions" className="btn btn-gold">{t({ en: 'Start the application', ur: 'درخواست شروع کریں' })} <Icon name="arrow" /></Link>
          <a className="btn btn-wa" href={whatsappLink(t({
            en: 'Assalam o Alaikum, I would like to ask about admission and fees.',
            ur: 'السلام علیکم، مجھے داخلے اور فیس کے بارے میں معلومات چاہییں۔',
          }))} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /> {t({ en: 'Ask about fees', ur: 'فیس کے بارے میں پوچھیں' })}
          </a>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- Visit us ---------- */
export const VisitUs: React.FC = () => {
  const { t, lang } = useLang();
  return (
    <section className="section visit paper" aria-labelledby="visit-title">
      <div className="wrap visit__grid">
        <Reveal className="visit__copy">
          <span className="eyebrow">{t({ en: 'Come and see us', ur: 'ہم سے ملنے آئیں' })}</span>
          <h2 id="visit-title" className="section-title">{t({
            en: 'The best way to choose a school is to walk through it.',
            ur: 'اسکول چننے کا بہترین طریقہ یہ ہے کہ اسے خود آ کر دیکھیں۔',
          })}</h2>
          <p className="lead">{t({
            en: 'Visit during school hours, meet the teachers and see a class in action. No appointment needed, but a call helps us show you around.',
            ur: 'اسکول کے اوقات میں تشریف لائیں، اساتذہ سے ملیں اور کلاس میں پڑھائی ہوتی دیکھیں۔ پہلے سے وقت لینا ضروری نہیں، لیکن فون کر دیں تو ہم آپ کو بہتر طریقے سے اسکول دکھا سکیں گے۔',
          })}</p>
          <ul className="visit__list">
            <li><Icon name="pin" /><span>{t(SCHOOL.address)}</span></li>
            <li><Icon name="clock" /><span>{t(SCHOOL.officeHours)}</span></li>
            <li><Icon name="phone" /><a href={SCHOOL.phoneHref} dir="ltr">{SCHOOL.phoneDisplay}</a></li>
          </ul>
          <div className="visit__actions">
            <a className="btn btn-gold" href={SCHOOL.phoneHref}><Icon name="phone" /> {t({ en: 'Call the office', ur: 'آفس فون کریں' })}</a>
            <a className="btn btn-ghost" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapQuery)}`} target="_blank" rel="noreferrer">{t({ en: 'Get directions', ur: 'راستہ دیکھیں' })}</a>
          </div>
        </Reveal>
        <Doodle name="arrow" color="red" style={{ top: '18%', insetInlineStart: '47%', width: 60 }} className="doodle--hide-sm visit__arrow" />
        <Reveal delay={150} className="visit__map card">
          <iframe
            title={t({ en: 'Map showing Cambridge School System Muridke', ur: 'نقشہ: کیمبرج اسکول سسٹم مریدکے' })}
            src={`https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&hl=${lang}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="visit__pin hand">{t({ en: 'We’re here!', ur: 'ہم یہاں ہیں!' })}</span>
        </Reveal>
      </div>
    </section>
  );
};
