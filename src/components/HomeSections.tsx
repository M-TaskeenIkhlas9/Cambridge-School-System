import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal, { useInView } from './Reveal';
import Icon from './Icon';
import Doodle from './Doodle';
import { ADMISSION_STEPS, FACILITIES, PROMISES, SCHOOL, whatsappLink } from '../data/school';
import './HomeSections.css';

/* ---------- What parents can count on ---------- */
export const Promises: React.FC = () => (
  <section className="section promises paper" aria-labelledby="promises-title">
    <Doodle name="heart" color="red" style={{ top: '11%', left: '16%', width: 48 }} className="doodle--hide-sm" />
    <Doodle name="swirl" style={{ top: '13%', right: '15%', width: 70 }} className="doodle--hide-sm" />
    <div className="wrap">
      <div className="section-head center">
        <span className="eyebrow">For parents</span>
        <h2 id="promises-title" className="section-title">What you can <Reveal as="span" className="mark-wrap"><span className="mark">count on</span></Reveal></h2>
      </div>
      <ul className="promises__grid">
        {PROMISES.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 110} className="promise card">
            <span className="promise__icon"><Icon name={p.icon} /></span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <svg className="promise__tick" viewBox="0 0 48 40" aria-hidden="true"><path d="M5 22c5 4 9 8 12 13C24 20 32 10 44 4" /></svg>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

/* ---------- Campus polaroids ---------- */
export const CampusStrip: React.FC = () => {
  const track = useRef<HTMLUListElement>(null);
  const nudge = (dir: number) => track.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });
  return (
    <section className="section campus" aria-labelledby="campus-title">
      <Doodle name="star" color="gold" style={{ top: '12%', left: '42%', width: 40 }} className="doodle--hide-sm" />
      <div className="wrap campus__head">
        <div className="section-head">
          <span className="eyebrow">Take a peek</span>
          <h2 id="campus-title" className="section-title">Around the campus</h2>
        </div>
        <div className="campus__controls">
          <button type="button" onClick={() => nudge(-1)} aria-label="Scroll back"><Icon name="arrow" /></button>
          <button type="button" onClick={() => nudge(1)} aria-label="Scroll forward"><Icon name="arrow" /></button>
        </div>
      </div>
      <ul className="campus__track" ref={track} tabIndex={0} aria-label="Campus facilities">
        {FACILITIES.map((f, i) => (
          <li key={f.name} className="polaroid" style={{ '--r': `${(i % 2 ? 1 : -1) * (1.2 + (i % 3) * .6)}deg` } as React.CSSProperties}>
            <span className="polaroid__tape" aria-hidden="true" />
            <div className={`polaroid__photo tone-${i % 4}`}>
              {f.image ? <img src={f.image} alt={f.name} loading="lazy" /> : <Icon name={f.icon} />}
            </div>
            <p className="polaroid__cap hand">{f.name}</p>
          </li>
        ))}
        <li className="polaroid polaroid--more">
          <Link to="/facilities">See the whole campus <Icon name="arrow" /></Link>
        </li>
      </ul>
    </section>
  );
};

/* ---------- Principal's letter ---------- */
export const PrincipalNote: React.FC = () => (
  <section className="section letter-sec" aria-labelledby="letter-title">
    <div className="wrap">
      <Reveal className="letter paper margin-line card">
        <Doodle name="bulb" color="gold" style={{ top: '1.6rem', right: '1.8rem', width: 54 }} />
        <span className="eyebrow">A note from the Principal</span>
        <h2 id="letter-title" className="letter__title">Dear parents,</h2>
        <div className="letter__body">
          <p>Choosing a school is one of the biggest decisions you make for your child. You want them to do well in exams, but you also want them to grow up honest, polite and confident.</p>
          <p>At Cambridge we take both jobs seriously. Our classes are small enough for teachers to notice who is quiet, who is struggling and who is ready for more. And our doors are always open, so please come and see us for yourself.</p>
        </div>
        <p className="letter__sign hand">The Principal</p>
        <p className="letter__school">The Cambridge School System, {SCHOOL.town}</p>
      </Reveal>
    </div>
  </section>
);

/* ---------- Admission journey ---------- */
export const Journey: React.FC = () => {
  const { ref, inView } = useInView<HTMLOListElement>(0.25);
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <div className="wrap">
        <Doodle name="crown" color="gold" style={{ top: '6%', right: '18%', width: 58 }} className="doodle--hide-sm" />
        <div className="section-head center">
          <span className="eyebrow journey__eyebrow">Four simple steps</span>
          <h2 id="journey-title" className="section-title">How admission works</h2>
        </div>
        <ol ref={ref} className={`journey__steps ${inView ? 'is-in' : ''}`}>
          <svg className="journey__path" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M40 30 C 200 -10, 300 70, 500 30 S 800 -10, 960 30" />
          </svg>
          {ADMISSION_STEPS.map((s, i) => (
            <li key={s.title} className="step" style={{ '--i': i } as React.CSSProperties}>
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <Reveal className="journey__cta">
          <Link to="/admissions" className="btn btn-gold">Start the application <Icon name="arrow" /></Link>
          <a className="btn btn-wa" href={whatsappLink('Assalam o Alaikum, I would like to ask about admission and fees.')} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /> Ask about fees
          </a>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- Visit us ---------- */
export const VisitUs: React.FC = () => (
  <section className="section visit paper" aria-labelledby="visit-title">
    <div className="wrap visit__grid">
      <Reveal className="visit__copy">
        <span className="eyebrow">Come and see us</span>
        <h2 id="visit-title" className="section-title">The best way to choose a school is to walk through it.</h2>
        <p className="lead">Visit during school hours, meet the teachers and see a class in action. No appointment needed, but a call helps us show you around.</p>
        <ul className="visit__list">
          <li><Icon name="pin" /><span>{SCHOOL.address}</span></li>
          <li><Icon name="clock" /><span>{SCHOOL.officeHours}</span></li>
          <li><Icon name="phone" /><a href={SCHOOL.phoneHref}>{SCHOOL.phoneDisplay}</a></li>
        </ul>
        <div className="visit__actions">
          <a className="btn btn-gold" href={SCHOOL.phoneHref}><Icon name="phone" /> Call the office</a>
          <a className="btn btn-ghost" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapQuery)}`} target="_blank" rel="noreferrer">Get directions</a>
        </div>
      </Reveal>
      <Doodle name="arrow" color="red" style={{ top: '18%', left: '47%', width: 60 }} className="doodle--hide-sm" />
      <Reveal delay={150} className="visit__map card">
        <iframe
          title="Map showing Cambridge School System Muridke"
          src={`https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <span className="visit__pin hand">We’re here!</span>
      </Reveal>
    </div>
  </section>
);
