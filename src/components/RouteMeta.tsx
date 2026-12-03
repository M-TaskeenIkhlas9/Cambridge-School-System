import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../i18n/lang';

export const SITE_URL = 'https://cambridge-school-system.vercel.app';

type Meta = { title: string; description: string };

// One title and description per page, so each shows up properly on Google and in shared links.
export const PAGE_META: Record<string, Meta> = {
  '/': {
    title: 'The Cambridge School System Muridke · Playgroup to Matric',
    description: 'The Cambridge School System Muridke: Playgroup to Matric. Strong academics, Islamic values and teachers who know every child by name. Admissions open.',
  },
  '/about': {
    title: 'About us · The Cambridge School System Muridke (Regd. 2994)',
    description: 'A registered English-medium school in Canal Park, Muridke, from Playgroup to Matric (BISE Lahore). Our mission, values, principal’s message and answers to parents’ questions.',
  },
  '/careers': {
    title: 'Teach with us · Careers at Cambridge School System Muridke',
    description: 'Teaching posts at The Cambridge School System Muridke: early years, primary, science, maths, English, computer and Islamiat teachers. Send your details on WhatsApp.',
  },
  '/admission-form': {
    title: 'Printable admission form 2027–28 · Cambridge School System Muridke',
    description: 'Print the bilingual admission form, fill it by hand and bring it to the school office with the documents.',
  },
  '/academics': {
    title: 'Academics · Playgroup to Matric · Cambridge School Muridke',
    description: 'What your child learns at each stage, from phonics in Playgroup to Matric board exam preparation in the Science and Computer groups.',
  },
  '/admissions': {
    title: 'Admissions 2027–28 · Cambridge School System Muridke',
    description: 'Apply online in five minutes. Admission steps, the documents you need and a short assessment to find the right class, Playgroup to Class 10.',
  },
  '/facilities': {
    title: 'Campus & facilities · Cambridge School System Muridke',
    description: 'Science and computer labs, a library, sports ground, early years play area, prayer area and pick and drop across Muridke.',
  },
  '/contact': {
    title: 'Contact & directions · Cambridge School System Muridke',
    description: 'Call or WhatsApp 0307 4511321, find us on the map in Muridke, or send a question about fees, transport and timings.',
  },
};

// Browser-tab titles for visitors reading in Urdu.
const UR_TITLES: Record<string, string> = {
  '/': 'دی کیمبرج اسکول سسٹم مریدکے · پلے گروپ سے میٹرک تک',
  '/about': 'تعارف · دی کیمبرج اسکول سسٹم مریدکے',
  '/careers': 'ملازمتیں · کیمبرج اسکول سسٹم مریدکے',
  '/admission-form': 'داخلہ فارم (پرنٹ) · کیمبرج اسکول سسٹم مریدکے',
  '/academics': 'تعلیم · پلے گروپ سے میٹرک تک · کیمبرج اسکول مریدکے',
  '/admissions': 'داخلے 2027–28 · کیمبرج اسکول سسٹم مریدکے',
  '/facilities': 'اسکول اور سہولیات · کیمبرج اسکول سسٹم مریدکے',
  '/contact': 'رابطہ اور راستہ · کیمبرج اسکول سسٹم مریدکے',
};

const NOT_FOUND: Meta = {
  title: 'Page not found · Cambridge School System Muridke',
  description: 'This page does not exist. Go back to the homepage of the Cambridge School System Muridke.',
};

function setMeta(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const named = (name: string) => () => Object.assign(document.createElement('meta'), { name });
const prop = (property: string) => () => {
  const m = document.createElement('meta');
  m.setAttribute('property', property);
  return m;
};

const RouteMeta: React.FC = () => {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const known = PAGE_META[path];
    const meta = known ?? NOT_FOUND;
    const url = SITE_URL + (path === '/' ? '/' : path);

    document.title = lang === 'ur' ? (known ? UR_TITLES[path] : 'صفحہ نہیں ملا · کیمبرج اسکول سسٹم مریدکے') : meta.title;
    setMeta('meta[name="description"]', 'content', meta.description, named('description'));
    setMeta('meta[property="og:title"]', 'content', meta.title, prop('og:title'));
    setMeta('meta[property="og:description"]', 'content', meta.description, prop('og:description'));
    setMeta('meta[property="og:url"]', 'content', url, prop('og:url'));
    // Real pages get a canonical link; unknown links are kept out of Google instead.
    if (known) {
      setMeta('link[rel="canonical"]', 'href', url, () => Object.assign(document.createElement('link'), { rel: 'canonical' }));
      document.head.querySelector('meta[name="robots"]')?.remove();
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
      setMeta('meta[name="robots"]', 'content', 'noindex', named('robots'));
    }
  }, [pathname, lang]);

  return null;
};

export default RouteMeta;
