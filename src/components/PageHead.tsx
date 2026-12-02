import React from 'react';
import Doodle, { DoodleName } from './Doodle';

type Props = { eyebrow: string; title: React.ReactNode; lead: string; doodle?: DoodleName; children?: React.ReactNode };

const PageHead: React.FC<Props> = ({ eyebrow, title, lead, doodle = 'star', children }) => (
  <header className="page-head paper margin-line">
    <Doodle name={doodle} color="gold" style={{ top: '22%', right: '14%', width: 84 }} className="doodle--hide-sm" />
    <Doodle name="sparkle" color="red" style={{ bottom: '18%', right: '28%', width: 34 }} className="doodle--hide-sm" />
    <div className="wrap page-head__inner">
      <span className="eyebrow page-head__eyebrow">{eyebrow}</span>
      <h1 className="page-head__title">{title}</h1>
      <p className="lead page-head__lead">{lead}</p>
      {children}
    </div>
  </header>
);

export default PageHead;
