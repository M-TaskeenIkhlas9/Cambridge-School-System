import React from 'react';
import Hero from '../components/Hero';
import Stages from '../components/Stages';
import NoticeBoard from '../components/NoticeBoard';
import { CampusStrip, Journey, ParentLinks, PrincipalNote, ProofStrip, Promises, VisitUs } from '../components/HomeSections';

const HomePage: React.FC = () => (
  <main id="main">
    <Hero />
    <ProofStrip />
    <Stages />
    <Promises />
    <ParentLinks />
    <NoticeBoard />
    <CampusStrip />
    <PrincipalNote />
    <Journey />
    <VisitUs />
  </main>
);

export default HomePage;
