import React, { useState } from 'react';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { FACILITIES, Facility } from '../data/school';
import './Pages.css';

const CATS: ('All' | Facility['category'])[] = ['All', 'Learning', 'Sports & play', 'Care & faith'];

const FacilitiesPage: React.FC = () => {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const list = cat === 'All' ? FACILITIES : FACILITIES.filter((f) => f.category === cat);

  return (
    <main id="main">
      <PageHead
      doodle="atom"
        eyebrow="Our campus"
        title={<>A campus built for <span className="mark is-in">curious</span> children</>}
        lead="Labs to experiment in, a library to get lost in, ground to run on, and a safe place to pray. Here is what’s inside our gates."
      />
      <section className="section" aria-labelledby="fac-title">
        <div className="wrap">
          <h2 id="fac-title" className="sr-only">Facilities</h2>
          <div className="chips" role="group" aria-label="Filter facilities">
            {CATS.map((c) => (
              <button key={c} type="button" className={`chip ${cat === c ? 'is-active' : ''}`} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <ul className="fac-grid">
            {list.map((f, i) => (
              <li key={f.name} className="fac card" style={{ '--i': i } as React.CSSProperties}>
                <div className={`fac__art tone-${FACILITIES.indexOf(f) % 4}`}>
                  {f.image ? <img src={f.image} alt={f.name} loading="lazy" /> : <Icon name={f.icon} />}
                  <span className="fac__cat">{f.category}</span>
                </div>
                <div className="fac__body">
                  <h3>{f.name}</h3>
                  <p>{f.blurb}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section safety" aria-labelledby="safety-title">
        <div className="wrap split">
          <Reveal className="split__copy">
            <span className="eyebrow">Safety first</span>
            <h2 id="safety-title" className="section-title">You drop them off. We take it from there.</h2>
            <p className="lead">Children are only handed over to parents or registered drivers. If anything happens during the day, you hear from us straight away.</p>
          </Reveal>
          <ul className="checklist">
            {['Guarded gate with a visitor register', 'Staff on duty at break and dismissal', 'First aid on campus', 'Registered drivers for school transport', 'Separate areas for the youngest children'].map((t, i) => (
              <Reveal as="li" key={t} delay={i * 90}><Icon name="check" /> {t}</Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default FacilitiesPage;
