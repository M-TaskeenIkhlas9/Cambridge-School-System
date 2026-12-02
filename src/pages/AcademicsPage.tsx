import React from 'react';
import PageHead from '../components/PageHead';
import Stages from '../components/Stages';
import LiveTimetable from '../components/LiveTimetable';
import YearCalendar from '../components/YearCalendar';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import type { IconName } from '../data/school';
import { Bi, MarkedText, useLang } from '../i18n/lang';
import './Pages.css';

const APPROACH: { icon: IconName; title: Bi; body: Bi }[] = [
  { icon: 'heart',
    title: { en: 'Small sections', ur: 'چھوٹے سیکشن' },
    body: { en: 'Fewer children per class, so every student is heard and every copy is checked.', ur: 'ہر کلاس میں کم بچے، تاکہ ہر طالب علم کی بات سنی جائے اور ہر کاپی چیک ہو۔' } },
  { icon: 'chat',
    title: { en: 'Concepts, not cramming', ur: 'رٹا نہیں، سمجھ' },
    body: { en: 'Questions, experiments and real examples, so learning stays after the test is over.', ur: 'سوال، تجربے اور حقیقی مثالیں، تاکہ ٹیسٹ کے بعد بھی سبق یاد رہے۔' } },
  { icon: 'star',
    title: { en: 'Values every day', ur: 'ہر روز اچھی تربیت' },
    body: { en: 'Islamiat, Nazra Quran and good manners are part of the timetable, not an extra.', ur: 'اسلامیات، ناظرہ قرآن اور اچھے آداب ٹائم ٹیبل کا حصہ ہیں، کوئی اضافی چیز نہیں۔' } },
  { icon: 'check',
    title: { en: 'Regular checks', ur: 'باقاعدہ جانچ' },
    body: { en: 'Weekly class tests, monthly reports and term exams, all shared with parents.', ur: 'ہفتہ وار کلاس ٹیسٹ، ماہانہ رپورٹ اور ٹرم کے امتحان، سب والدین کو دکھائے جاتے ہیں۔' } },
];

const BEYOND: Bi<string[]> = {
  en: ['Annual sports day', 'Science exhibition', 'Speech & debate', 'Naat & qirat competitions', 'Art and calligraphy', 'Independence Day show', 'Study trips', 'Annual result day'],
  ur: ['سالانہ اسپورٹس ڈے', 'سائنس نمائش', 'تقریر اور مباحثہ', 'نعت اور قرأت کے مقابلے', 'آرٹ اور خطاطی', 'یومِ آزادی کا پروگرام', 'مطالعاتی دورے', 'سالانہ رزلٹ ڈے'],
};

const AcademicsPage: React.FC = () => {
  const { t } = useLang();
  return (
    <main id="main">
      <PageHead
        doodle="aplus"
        eyebrow={t({ en: 'Academics', ur: 'تعلیم' })}
        title={<MarkedText parts={t({ en: ['Every class, ', 'step by step', ''], ur: ['ہر کلاس، ', 'قدم بہ قدم', ''] })} />}
        lead={t({
          en: 'From learning the ABC in Playgroup to sitting the Matric board exam, here is what your child learns at each stage.',
          ur: 'پلے گروپ میں اے بی سی سیکھنے سے لے کر میٹرک کے بورڈ امتحان تک، یہ ہے وہ سب جو آپ کا بچہ ہر مرحلے پر سیکھتا ہے۔',
        })}
      />
      <Stages showLink={false} />

      <section className="section paper" aria-labelledby="day-title">
        <div className="wrap split">
          <Reveal className="split__copy">
            <span className="eyebrow">{t({ en: 'Inside a school day', ur: 'اسکول کا ایک دن' })}</span>
            <h2 id="day-title" className="section-title">{t({ en: 'What happens between the first bell and the last', ur: 'پہلی گھنٹی سے آخری گھنٹی تک کیا ہوتا ہے' })}</h2>
            <p className="lead">{t({
              en: 'The day starts with assembly and ends with sport or art. Core subjects come in the morning, when children are fresh. Open the timetable to see what’s happening right now.',
              ur: 'دن کا آغاز اسمبلی سے اور اختتام کھیل یا آرٹ پر ہوتا ہے۔ اہم مضامین صبح پڑھائے جاتے ہیں جب بچے تازہ دم ہوتے ہیں۔ ٹائم ٹیبل کھولیں اور دیکھیں کہ اس وقت کیا ہو رہا ہے۔',
            })}</p>
          </Reveal>
          <Reveal delay={150}><LiveTimetable /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="approach-title">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{t({ en: 'How we teach', ur: 'ہم کیسے پڑھاتے ہیں' })}</span>
            <h2 id="approach-title" className="section-title">{t({ en: 'Four habits in every classroom', ur: 'ہر کلاس روم کی چار عادتیں' })}</h2>
          </div>
          <ul className="tiles">
            {APPROACH.map((a, i) => (
              <Reveal as="li" key={a.title.en} delay={i * 100} className="tile card">
                <span className="tile__icon"><Icon name={a.icon} /></span>
                <h3>{t(a.title)}</h3>
                <p>{t(a.body)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <YearCalendar />

      <section className="section beyond" aria-labelledby="beyond-title">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">{t({ en: 'Beyond the books', ur: 'کتابوں سے آگے' })}</span>
            <h2 id="beyond-title" className="section-title">{t({ en: 'The days children remember', ur: 'وہ دن جو بچوں کو ہمیشہ یاد رہتے ہیں' })}</h2>
          </div>
          <ul className="stickers">
            {t(BEYOND).map((b, i) => (
              <Reveal as="li" key={b} delay={i * 70} className={`sticker sticker--${i % 4}`}>{b}</Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default AcademicsPage;
