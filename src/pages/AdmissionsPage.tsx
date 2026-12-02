import React, { useState } from 'react';
import PageHead from '../components/PageHead';
import EnquiryForm from '../components/EnquiryForm';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { Journey } from '../components/HomeSections';
import { DOCUMENTS, SCHOOL } from '../data/school';
import './Pages.css';

const AdmissionsPage: React.FC = () => {
  const [have, setHave] = useState<boolean[]>(() => DOCUMENTS.map(() => false));
  const done = have.filter(Boolean).length;

  return (
    <main id="main">
      <PageHead
      doodle="rocket"
        eyebrow="Admissions · Session 2027–28"
        title={<>Join the Cambridge <span className="mark is-in">family</span></>}
        lead="Applying takes about five minutes. Send us the form, and the admission office will call you to arrange the assessment and a campus visit."
      />

      <section className="section" aria-labelledby="apply-title">
        <div className="wrap apply">
          <div className="apply__side">
            <Reveal>
              <span className="eyebrow">Before you visit</span>
              <h2 id="apply-title" className="section-title apply__title">Documents checklist</h2>
              <p className="apply__sub">Tick off what you already have. Bring the rest on admission day.</p>
            </Reveal>
            <Reveal delay={100} className="docs card paper">
              <ul>
                {DOCUMENTS.map((d, i) => (
                  <li key={d}>
                    <label className={have[i] ? 'is-checked' : ''}>
                      <input type="checkbox" checked={have[i]} onChange={() => setHave((h) => h.map((v, j) => (j === i ? !v : v)))} />
                      <span className="docs__box" aria-hidden="true"><Icon name="check" /></span>
                      <span className="docs__text">{d}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <p className="docs__count hand" aria-live="polite">
                {done === DOCUMENTS.length ? 'All set! See you soon.' : `${done} of ${DOCUMENTS.length} ready`}
              </p>
            </Reveal>
            <Reveal delay={200} className="apply__call">
              <Icon name="phone" />
              <p>Prefer to talk? Call the admission office on <a href={SCHOOL.phoneHref}>{SCHOOL.phoneDisplay}</a>, {SCHOOL.officeHours}.</p>
            </Reveal>
          </div>
          <div className="apply__form">
            <Reveal><h2 className="apply__formtitle">Admission form</h2></Reveal>
            <Reveal delay={120}><EnquiryForm mode="admission" /></Reveal>
          </div>
        </div>
      </section>

      <div className="section-gap" />
      <Journey />
    </main>
  );
};

export default AdmissionsPage;
