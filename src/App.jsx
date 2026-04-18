import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { PageLoader } from './components/PageLoader';
import { useRevealObserver } from './hooks/useRevealObserver';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === '/' || location.pathname === '/index.html';
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isNavbarSolid, setIsNavbarSolid] = useState(!isHomePage);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useRevealObserver(location.pathname);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 550);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const updateScrollState = () => {
      setIsNavbarSolid(!isHomePage || window.scrollY > 40);
      setShowBackToTop(window.scrollY > 280);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollState);
    };
  }, [isHomePage]);

  return (
    <>
      <PageLoader visible={isLoading} />
      <Navbar
        isSolid={isNavbarSolid}
        menuOpen={menuOpen}
        onToggle={() => setMenuOpen((value) => !value)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop visible={showBackToTop} />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}