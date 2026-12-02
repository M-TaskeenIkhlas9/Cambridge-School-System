import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import ScrollExtras from './components/ScrollExtras';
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
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </PageTurn>
        <Footer />
        <ScrollExtras />
        <WhatsAppFab />
      </ScrollToTop>
    </Router>
    </LangProvider>
  );
}

export default App;
