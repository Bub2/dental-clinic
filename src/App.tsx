import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import type { PageId } from './types';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ConsentBanner from './components/ConsentBanner';
import SeoHead from './components/SeoHead';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import BookingPage from './components/pages/BookingPage';
import AdminPage from './components/pages/AdminPage';
import LegalPage from './components/pages/LegalPage';
import NotFoundPage from './components/pages/NotFoundPage';
import { trackEvent } from './utils/analytics';

const pageToPath: Record<Exclude<PageId, 'not-found'>, string> = {
  home: '/',
  booking: '/booking',
  admin: '/admin',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
};

const resolvePageFromPath = (pathname: string): PageId => {
  switch (pathname) {
    case '/':
      return 'home';
    case '/booking':
      return 'booking';
    case '/admin':
      return 'admin';
    case '/privacy-policy':
      return 'privacy';
    case '/terms-of-service':
      return 'terms';
    default:
      return 'not-found';
  }
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = resolvePageFromPath(location.pathname);

  const navigateTo = (page: PageId) => {
    const path = page === 'not-found' ? '/not-found' : pageToPath[page];
    if (path) navigate(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    trackEvent('page_view', { page: currentPage, path: location.pathname });
  }, [currentPage, location.pathname]);

  const seoConfig: Record<PageId, { title: string; description: string; path: string }> = {
    home: {
      title: 'Afya Dental Care | Nairobi Dental Clinic',
      description: 'Comprehensive dental care in Nairobi: general dentistry, cosmetic treatments, orthodontics, implants, and emergency support.',
      path: '/',
    },
    booking: {
      title: 'Book an Appointment | Afya Dental Care',
      description: 'Book your dental appointment online at Afya Dental Care in Nairobi.',
      path: '/booking',
    },
    admin: {
      title: 'Admin Dashboard | Afya Dental Care',
      description: 'Manage appointment operations for Afya Dental Care.',
      path: '/admin',
    },
    privacy: {
      title: 'Privacy Policy | Afya Dental Care',
      description: 'Learn how Afya Dental Care handles and protects your personal data.',
      path: '/privacy-policy',
    },
    terms: {
      title: 'Terms of Service | Afya Dental Care',
      description: 'Terms and conditions for using Afya Dental Care services and website.',
      path: '/terms-of-service',
    },
    'not-found': {
      title: 'Page Not Found | Afya Dental Care',
      description: 'The page you are looking for could not be found.',
      path: location.pathname,
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        title={seoConfig[currentPage].title}
        description={seoConfig[currentPage].description}
        path={seoConfig[currentPage].path}
      />
      {/* Skip navigation link for accessibility */}
      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>

      <Navbar currentPage={currentPage} setCurrentPage={navigateTo} />

      <main id="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero setCurrentPage={navigateTo} />
                <Services setCurrentPage={navigateTo} />
                <About />
                <Gallery />
                <Testimonials />
                <FAQ />
                <Contact setCurrentPage={navigateTo} />
              </>
            }
          />
          <Route path="/booking" element={<BookingPage setCurrentPage={navigateTo} />} />
          <Route path="/admin" element={<AdminPage setCurrentPage={navigateTo} />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" setCurrentPage={navigateTo} />} />
          <Route path="/terms-of-service" element={<LegalPage type="terms" setCurrentPage={navigateTo} />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage setCurrentPage={navigateTo} />} />
        </Routes>
      </main>

      <Footer setCurrentPage={navigateTo} />
      <WhatsAppButton />
      <ConsentBanner />
    </div>
  );
}
