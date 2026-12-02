import React from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';
import './Pages.css';

const NotFoundPage: React.FC = () => (
  <main id="main">
    <PageHead
      doodle="swirl"
      eyebrow="Page not found"
      title={<>This page has gone <span className="mark is-in">out to play</span></>}
      lead="The link may be old or typed slightly wrong. Everything you need is one tap away."
    >
      <div className="not-found__actions">
        <Link to="/" className="btn btn-gold">Go to the homepage</Link>
        <Link to="/admissions" className="btn btn-ghost">Apply for admission</Link>
      </div>
    </PageHead>
  </main>
);

export default NotFoundPage;
