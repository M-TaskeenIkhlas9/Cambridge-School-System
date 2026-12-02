import React from 'react';
import PageHead from '../components/PageHead';
import EnquiryForm from '../components/EnquiryForm';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { VisitUs } from '../components/HomeSections';
import { SCHOOL, whatsappLink } from '../data/school';
import './Pages.css';

const ContactPage: React.FC = () => (
  <main id="main">
    <PageHead
      doodle="heart"
      eyebrow="Contact"
      title={<>Ask us <span className="mark is-in">anything</span></>}
      lead="Fees, transport, timings or a question about your child. Call, send a WhatsApp, or write to us below."
    />
    <section className="section" aria-labelledby="ways-title">
      <div className="wrap">
        <h2 id="ways-title" className="sr-only">Ways to reach us</h2>
        <ul className="ways">
          <Reveal as="li" className="way card">
            <a href={SCHOOL.phoneHref}>
              <span className="way__icon"><Icon name="phone" /></span>
              <span className="way__label">Call the office</span>
              <span className="way__value">{SCHOOL.phoneDisplay}</span>
            </a>
          </Reveal>
          <Reveal as="li" delay={100} className="way card">
            <a href={whatsappLink('Assalam o Alaikum, I have a question.')} target="_blank" rel="noreferrer">
              <span className="way__icon way__icon--wa"><Icon name="whatsapp" /></span>
              <span className="way__label">WhatsApp us</span>
              <span className="way__value">Usually replies the same day</span>
            </a>
          </Reveal>
          <Reveal as="li" delay={200} className="way card">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SCHOOL.mapQuery)}`} target="_blank" rel="noreferrer">
              <span className="way__icon"><Icon name="pin" /></span>
              <span className="way__label">Visit the campus</span>
              <span className="way__value">{SCHOOL.address}</span>
            </a>
          </Reveal>
        </ul>
        <div className="contact-form-wrap">
          <Reveal><h2 className="apply__formtitle">Write to us</h2></Reveal>
          <Reveal delay={100}><EnquiryForm mode="contact" /></Reveal>
        </div>
      </div>
    </section>
    <VisitUs />
  </main>
);

export default ContactPage;
