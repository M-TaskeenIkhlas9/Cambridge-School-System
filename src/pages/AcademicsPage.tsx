import React from 'react';
import PageHead from '../components/PageHead';
import Stages from '../components/Stages';
import LiveTimetable from '../components/LiveTimetable';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import type { IconName } from '../data/school';
import './Pages.css';

const APPROACH: { icon: IconName; title: string; body: string }[] = [
  { icon: 'heart', title: 'Small sections', body: 'Fewer children per class, so every student is heard and every copy is checked.' },
  { icon: 'chat', title: 'Concepts, not cramming', body: 'Questions, experiments and real examples, so learning stays after the test is over.' },
  { icon: 'star', title: 'Values every day', body: 'Islamiat, Nazra Quran and good manners are part of the timetable, not an extra.' },
  { icon: 'check', title: 'Regular checks', body: 'Weekly class tests, monthly reports and term exams, all shared with parents.' },
];

const BEYOND = ['Annual sports day', 'Science exhibition', 'Speech & debate', 'Naat & qirat competitions', 'Art and calligraphy', 'Independence Day show', 'Study trips', 'Annual result day'];

const AcademicsPage: React.FC = () => (
  <main id="main">
    <PageHead
      doodle="aplus"
      eyebrow="Academics"
      title={<>Every class, <span className="mark is-in">step by step</span></>}
      lead="From learning the ABC in Playgroup to sitting the Matric board exam, here is what your child learns at each stage."
    />
    <Stages showLink={false} />

    <section className="section paper" aria-labelledby="day-title">
      <div className="wrap split">
        <Reveal className="split__copy">
          <span className="eyebrow">Inside a school day</span>
          <h2 id="day-title" className="section-title">What happens between the first bell and the last</h2>
          <p className="lead">The day starts with assembly and ends with sport or art. Core subjects come in the morning, when children are fresh. Open the timetable to see what’s happening right now.</p>
        </Reveal>
        <Reveal delay={150}><LiveTimetable /></Reveal>
      </div>
    </section>

    <section className="section" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">How we teach</span>
          <h2 id="approach-title" className="section-title">Four habits in every classroom</h2>
        </div>
        <ul className="tiles">
          {APPROACH.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 100} className="tile card">
              <span className="tile__icon"><Icon name={a.icon} /></span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>

    <section className="section beyond" aria-labelledby="beyond-title">
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">Beyond the books</span>
          <h2 id="beyond-title" className="section-title">The days children remember</h2>
        </div>
        <ul className="stickers">
          {BEYOND.map((b, i) => (
            <Reveal as="li" key={b} delay={i * 70} className={`sticker sticker--${i % 4}`}>{b}</Reveal>
          ))}
        </ul>
      </div>
    </section>
  </main>
);

export default AcademicsPage;
