import React from 'react';
import Icon from './Icon';
import { whatsappLink } from '../data/school';
import './WhatsAppFab.css';

const WhatsAppFab: React.FC = () => (
  <a
    className="wa-fab"
    href={whatsappLink('Assalam o Alaikum, I would like to know about admissions at Cambridge School Muridke.')}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with the school on WhatsApp"
  >
    <Icon name="whatsapp" />
    <span className="wa-fab__label">Ask us on WhatsApp</span>
  </a>
);

export default WhatsAppFab;
