import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

const LandingPage = lazy(() => import('./components/LandingPage.jsx'));
const WorkPage = lazy(() => import('./components/WorkPage.jsx'));
const CategoryPage = lazy(() => import('./components/CategoryPage.jsx'));
const AboutPage = lazy(() => import('./components/AboutPage.jsx'));
const ResumePage = lazy(() => import('./components/ResumePage.jsx'));

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Header />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:category" element={<CategoryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="/projects/*" element={<Navigate to="/work" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
    <Footer />
  </BrowserRouter>
);

export default App;
