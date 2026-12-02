import React from 'react';
import Icon from './Icon';
import { whatsappLink } from '../data/school';
import { useLang } from '../i18n/lang';
import './WhatsAppFab.css';

const WhatsAppFab: React.FC = () => {
  const { t } = useLang();
  const label = t({ en: 'Ask us on WhatsApp', ur: 'واٹس ایپ پر پوچھیں' });
  return (
    <a
      className="wa-fab"
      href={whatsappLink(t({
        en: 'Assalam o Alaikum, I would like to know about admissions at Cambridge School Muridke.',
        ur: 'السلام علیکم، مجھے کیمبرج اسکول مریدکے میں داخلوں کے بارے میں معلومات چاہییں۔',
      }))}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <Icon name="whatsapp" />
      <span className="wa-fab__label">{label}</span>
    </a>
  );
};

export default WhatsAppFab;
