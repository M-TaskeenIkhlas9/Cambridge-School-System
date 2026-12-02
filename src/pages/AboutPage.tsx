import React from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import Crest from '../components/Crest';
import Faq from '../components/Faq';
import { PrincipalNote } from '../components/HomeSections';
import { SCHOOL } from '../data/school';
import { Bi, MarkedText, useLang } from '../i18n/lang';
import './Pages.css';

const FACTS: { label: Bi; value: Bi }[] = [
  { label: { en: 'Registration', ur: 'رجسٹریشن' }, value: { en: `Regd. No. ${SCHOOL.regNo}`, ur: `رجسٹریشن نمبر ${SCHOOL.regNo}` } },
  { label: { en: 'Medium', ur: 'ذریعۂ تعلیم' }, value: { en: 'English medium', ur: 'انگلش میڈیم' } },
  { label: { en: 'Classes', ur: 'کلاسیں' }, value: { en: 'Playgroup to Matric (Class 10)', ur: 'پلے گروپ سے میٹرک (دہم) تک' } },
  { label: { en: 'Matric board', ur: 'میٹرک بورڈ' }, value: { en: 'BISE Lahore · Science & Computer', ur: 'بی آئی ایس ای لاہور · سائنس اور کمپیوٹر' } },
  { label: { en: 'Session', ur: 'سیشن' }, value: { en: 'April to March', ur: 'اپریل سے مارچ' } },
  { label: { en: 'Campus', ur: 'کیمپس' }, value: SCHOOL.address },
];

const VALUES: { word: string; name: Bi; body: Bi }[] = [
  { word: 'علم', name: { en: 'Ilm · Knowledge', ur: 'علم' },
    body: { en: 'Strong English, maths and science, taught so children understand, not just memorise.', ur: 'مضبوط انگریزی، ریاضی اور سائنس، اس طرح کہ بچے سمجھیں، صرف رٹا نہ لگائیں۔' } },
  { word: 'ادب', name: { en: 'Adab · Manners', ur: 'ادب' },
    body: { en: 'Respect for parents, teachers and each other, practised every day in class and on the ground.', ur: 'والدین، اساتذہ اور ایک دوسرے کا احترام، جو ہر روز کلاس اور میدان میں سیکھا جاتا ہے۔' } },
  { word: 'ایمان', name: { en: 'Imaan · Faith', ur: 'ایمان' },
    body: { en: 'Nazra Quran, Islamiat and daily prayer, so faith grows alongside learning.', ur: 'ناظرہ قرآن، اسلامیات اور روزانہ نماز، تاکہ علم کے ساتھ ایمان بھی بڑھے۔' } },
  { word: 'ہمت', name: { en: 'Himmat · Confidence', ur: 'ہمت' },
    body: { en: 'Speeches, sports and responsibilities that help quiet children find their voice.', ur: 'تقریریں، کھیل اور ذمہ داریاں، جن سے خاموش بچے بھی بولنا سیکھ جاتے ہیں۔' } },
];

const AboutPage: React.FC = () => {
  const { t } = useLang();
  return (
    <main id="main">
      <PageHead
        doodle="crown"
        eyebrow={t({ en: 'About us', ur: 'ہمارے بارے میں' })}
        title={<MarkedText parts={t({ en: ['A neighbourhood school with ', 'big', ' hopes'], ur: ['محلے کا اسکول، ', 'بڑے', ' خوابوں کے ساتھ'] })} />}
        lead={t({
          en: 'The Cambridge School System is a registered English-medium school in Canal Park, Muridke. We teach children from their first day in Playgroup to their Matric board exams, close to home.',
          ur: 'دی کیمبرج اسکول سسٹم کینال پارک، مریدکے میں ایک رجسٹرڈ انگلش میڈیم اسکول ہے۔ ہم بچوں کو پلے گروپ کے پہلے دن سے میٹرک کے بورڈ امتحان تک، گھر کے قریب، پڑھاتے ہیں۔',
        })}
      />

      {/* at a glance: set out like a school certificate */}
      <section className="section" aria-labelledby="glance-title">
        <div className="wrap about-glance">
          <Reveal className="about-glance__copy">
            <span className="eyebrow">{t({ en: 'At a glance', ur: 'ایک نظر میں' })}</span>
            <h2 id="glance-title" className="section-title">{t({ en: 'The facts parents ask for first', ur: 'وہ باتیں جو والدین سب سے پہلے پوچھتے ہیں' })}</h2>
            <p className="lead">{t({
              en: 'One campus, one family of teachers, and every stage of school under one roof.',
              ur: 'ایک کیمپس، اساتذہ کا ایک خاندان، اور اسکول کا ہر مرحلہ ایک ہی چھت کے نیچے۔',
            })}</p>
            <div className="about-glance__actions">
              <Link to="/admissions" className="btn btn-gold">{t({ en: 'Apply for admission', ur: 'داخلے کی درخواست دیں' })} <Icon name="arrow" /></Link>
              <a className="btn btn-ghost" href={SCHOOL.facebook} target="_blank" rel="noreferrer"><Icon name="facebook" /> {t({ en: 'Follow on Facebook', ur: 'فیس بک پر دیکھیں' })}</a>
            </div>
          </Reveal>
          <Reveal delay={120} className="cert card">
            <div className="cert__head">
              <Crest className="cert__crest" />
              <div>
                <p className="cert__school">{t(SCHOOL.name)}</p>
                <p className="cert__town">{t(SCHOOL.town)} · {t(SCHOOL.district)}</p>
              </div>
            </div>
            <dl className="cert__rows">
              {FACTS.map((f, i) => (
                <div key={f.label.en} className="cert__row" style={{ '--i': i } as React.CSSProperties}>
                  <dt>{t(f.label)}</dt>
                  <dd>{t(f.value)}</dd>
                </div>
              ))}
            </dl>
            <span className="cert__seal" aria-hidden="true">{t({ en: 'Regd.', ur: 'رجسٹرڈ' })}<b>{SCHOOL.regNo}</b></span>
          </Reveal>
        </div>
      </section>

      <section className="section paper" aria-labelledby="mission-title">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{t({ en: 'Why we exist', ur: 'ہمارا مقصد' })}</span>
            <h2 id="mission-title" className="section-title">{t({ en: 'Mission and vision', ur: 'مشن اور وژن' })}</h2>
          </div>
          <div className="mv">
            <Reveal className="mv__card card">
              <h3>{t({ en: 'Our mission', ur: 'ہمارا مشن' })}</h3>
              <p>{t({
                en: 'To give every child in Muridke a strong education and good character, at a school their family can trust and reach easily.',
                ur: 'مریدکے کے ہر بچے کو مضبوط تعلیم اور اچھی تربیت دینا، ایسے اسکول میں جس پر اس کا خاندان بھروسہ کر سکے اور جو گھر کے قریب ہو۔',
              })}</p>
            </Reveal>
            <Reveal delay={120} className="mv__card card">
              <h3>{t({ en: 'Our vision', ur: 'ہمارا وژن' })}</h3>
              <p>{t({
                en: 'Young people who leave Cambridge confident in English and science, proud of their faith and culture, and ready for college and life.',
                ur: 'ایسے نوجوان جو کیمبرج سے انگریزی اور سائنس میں پُراعتماد، اپنے دین اور ثقافت پر فخر کرتے ہوئے، کالج اور زندگی کے لیے تیار ہو کر نکلیں۔',
              })}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t({ en: 'What we stand for', ur: 'ہماری اقدار' })}</span>
            <h2 id="values-title" className="section-title">{t({ en: 'Four words on every classroom wall', ur: 'ہر کلاس روم کی دیوار پر چار الفاظ' })}</h2>
          </div>
          <ul className="values">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.word} delay={i * 110} className="value card">
                <span className="value__word" lang="ur" dir="rtl">{v.word}</span>
                <h3>{t(v.name)}</h3>
                <p>{t(v.body)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <PrincipalNote />
      <Faq />
    </main>
  );
};

export default AboutPage;
