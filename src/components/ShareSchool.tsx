import React, { useState } from 'react';
import Icon from './Icon';
import { useLang } from '../i18n/lang';

const URL = 'https://cambridge-school-system.vercel.app/';

/**
 * "Tell another parent": uses the phone's own share sheet where it exists,
 * otherwise opens WhatsApp with a ready-made message.
 */
const ShareSchool: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t, lang } = useLang();
  const [done, setDone] = useState(false);
  const text = t({
    en: 'Have a look at The Cambridge School System Muridke, Playgroup to Matric. Admissions are open:',
    ur: 'دی کیمبرج اسکول سسٹم مریدکے دیکھیں، پلے گروپ سے میٹرک تک۔ داخلے جاری ہیں:',
  });
  const link = lang === 'ur' ? `${URL}?lang=ur` : URL;

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'The Cambridge School System Muridke', text, url: link });
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}`, '_blank', 'noopener');
      }
      setDone(true);
      window.setTimeout(() => setDone(false), 2600);
    } catch {
      /* the visitor closed the share sheet: nothing to do */
    }
  };

  return (
    <button type="button" className={`share-btn ${done ? 'is-done' : ''} ${className}`} onClick={share}>
      <Icon name={done ? 'check' : 'heart'} />
      <span>{done
        ? t({ en: 'Thank you for sharing!', ur: 'شیئر کرنے کا شکریہ!' })
        : t({ en: 'Share with another parent', ur: 'کسی اور والدین کو بھیجیں' })}</span>
    </button>
  );
};

export default ShareSchool;
