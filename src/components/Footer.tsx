import React from 'react';
import { Link } from 'react-router-dom';
import Crest from './Crest';
import Icon from './Icon';
import { SCHOOL, whatsappLink } from '../data/school';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="footer__wave" aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 40c180-30 360-30 540-8s360 30 540 6 270-30 360-18v40H0Z" /></svg>
    </div>
    <div className="wrap footer__grid">
      <div className="footer__brand">
        <div className="footer__logo">
          <Crest className="footer__crest" />
          <div>
            <p className="footer__name">Cambridge</p>
            <p className="footer__sub">School System · Muridke</p>
          </div>
        </div>
        <p className="footer__urdu" lang="ur" dir="rtl">علم روشنی ہے</p>
        <p className="footer__tag">Knowledge is light. Playgroup to Matric, right here in Muridke.</p>
      </div>

      <div>
        <h2 className="footer__title">Explore</h2>
        <ul className="footer__links">
          <li><Link to="/academics">Classes & subjects</Link></li>
          <li><Link to="/facilities">Our campus</Link></li>
          <li><Link to="/admissions">Admissions</Link></li>
          <li><Link to="/contact">Visit us</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="footer__title">Talk to us</h2>
        <ul className="footer__contact">
          <li><Icon name="phone" /><a href={SCHOOL.phoneHref}>{SCHOOL.phoneDisplay}</a></li>
          <li><Icon name="whatsapp" /><a href={whatsappLink('Assalam o Alaikum, I would like to know about admissions.')} target="_blank" rel="noreferrer">Message on WhatsApp</a></li>
          <li><Icon name="pin" /><span>{SCHOOL.address}</span></li>
        </ul>
      </div>

      <div>
        <h2 className="footer__title">Timings</h2>
        <ul className="footer__contact">
          <li><Icon name="clock" /><span>School: {SCHOOL.schoolHours}</span></li>
          <li><Icon name="clock" /><span>Office: {SCHOOL.officeHours}</span></li>
        </ul>
      </div>
    </div>
    <div className="wrap footer__bottom">
      <p>© {new Date().getFullYear()} {SCHOOL.name} {SCHOOL.town}</p>
      <p className="hand">Made with care for our students ✎</p>
    </div>
  </footer>
);

export default Footer;
