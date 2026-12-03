import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import ScrollExtras from './components/ScrollExtras';
import Depth3D from './components/Depth3D';
import ScrollToTop from './ScrollToTop';
import PageTurn from './components/PageTurn';
import RouteMeta from './components/RouteMeta';
import { LangProvider } from './i18n/lang';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import ContactPage from './pages/ContactPage';
import CareersPage from './pages/CareersPage';
import PrintFormPage from './pages/PrintFormPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <LangProvider>
    <Router>
      <ScrollToTop>
        <RouteMeta />
        <Header />
        <PageTurn>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/admission-form" element={<PrintFormPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </PageTurn>
        <Footer />
        <ScrollExtras />
        <Depth3D />
        <WhatsAppFab />
      </ScrollToTop>
    </Router>
    </LangProvider>
  );
}

export default App;
