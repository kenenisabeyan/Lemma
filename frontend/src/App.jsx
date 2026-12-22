import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthProvider';
import { ThemeProvider } from './context/ThemeContext';
import { PageContentProvider } from './context/PageContentContext';
import { useAuth } from './hooks/useAuth';
import api from './services/api';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ScrollTelemetryHUD } from './components/common/ScrollTelemetryHUD';

// Public Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { ServicesPage } from './pages/public/ServicesPage';
import { Portfolio } from './pages/public/Portfolio';
import { Experience } from './pages/public/Experience';
import { CaseStudyPage } from './pages/public/CaseStudy';
import { InsightsPage } from './pages/public/InsightsPage';
import { InsightDetail } from './pages/public/InsightDetail';
import { ResourcesPage } from './pages/public/ResourcesPage';
import { TestimonialsPage } from './pages/public/TestimonialsPage';
import { FaqPage } from './pages/public/FaqPage';
import { Contact } from './pages/public/Contact';

// Admin Pages
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { ManageProjects } from './pages/admin/ManageProjects';
import { ManageServices } from './pages/admin/ManageServices';
import { ManageInsights } from './pages/admin/ManageInsights';
import { ManageTestimonials } from './pages/admin/ManageTestimonials';
import { ManageInquiries } from './pages/admin/ManageInquiries';
import { ManageMedia } from './pages/admin/ManageMedia';
import { ManageResources } from './pages/admin/ManageResources';
import { ManageFaqs } from './pages/admin/ManageFaqs';
import { ManagePageContents } from './pages/admin/ManagePageContents';
import { Settings } from './pages/admin/Settings';

// Scroll to Top, Hash Anchor & Page Title Manager
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Dynamic tab title that appears at top of browser
    const titles = {
      '/': 'Lemma | CIVIL ENG | ASTU',
      '/about': 'About | Lemma - CIVIL ENG | ASTU',
      '/projects': 'Projects | Lemma - CIVIL ENG | ASTU',
      '/services': 'Services | Lemma - CIVIL ENG | ASTU',
      '/experience': 'Experience | Lemma - CIVIL ENG | ASTU',
      '/insights': 'Insights | Lemma - CIVIL ENG | ASTU',
      '/resources': 'Resources | Lemma - CIVIL ENG | ASTU',
      '/testimonials': 'Testimonials | Lemma - CIVIL ENG | ASTU',
      '/contact': 'Contact | Lemma - CIVIL ENG | ASTU',
      '/faq': 'FAQ | Lemma - CIVIL ENG | ASTU',
      '/admin/login': 'Admin Portal | Lemma - CIVIL ENG | ASTU',
      '/admin': 'Dashboard | Lemma - CIVIL ENG | ASTU',
      '/admin/projects': 'Manage Projects | Lemma - CIVIL ENG | ASTU',
      '/admin/services': 'Manage Services | Lemma - CIVIL ENG | ASTU',
      '/admin/insights': 'Manage Insights | Lemma - CIVIL ENG | ASTU',
      '/admin/testimonials': 'Manage Testimonials | Lemma - CIVIL ENG | ASTU',
      '/admin/inquiries': 'Manage Inquiries | Lemma - CIVIL ENG | ASTU',
      '/admin/media': 'Manage Media | Lemma - CIVIL ENG | ASTU',
      '/admin/resources': 'Manage Resources | Lemma - CIVIL ENG | ASTU',
      '/admin/faqs': 'Manage FAQs | Lemma - CIVIL ENG | ASTU',
      '/admin/pages': 'Pages & Sections CMS | Lemma - CIVIL ENG | ASTU',
      '/admin/settings': 'Settings | Lemma - CIVIL ENG | ASTU'
    };

    if (pathname.startsWith('/projects/')) {
      document.title = 'Case Study | Lemma - CIVIL ENG | ASTU';
    } else if (pathname.startsWith('/insights/')) {
      document.title = 'News & Research | Lemma - CIVIL ENG | ASTU';
    } else if (pathname.startsWith('/admin/pages/')) {
      document.title = 'Edit Page Sections | Lemma - CIVIL ENG | ASTU';
    } else {
      document.title = titles[pathname] || 'Lemma | CIVIL ENG | ASTU';
    }

    if (hash) {
      const targetId = hash.replace('#', '');
      let attempts = 0;
      let scrolled = false;

      const tryScroll = () => {
        if (scrolled) return;
        attempts++;
        const el = document.getElementById(targetId);
        if (el) {
          scrolled = true;
          const navbarHeight = 80;
          const y = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        } else if (attempts < 15) {
          setTimeout(tryScroll, 40);
        }
      };

      setTimeout(tryScroll, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

// Synchronizes document meta description once from CMS SiteSettings
const SiteMetadataSync = () => {
  useEffect(() => {
    let active = true;
    api.get('/settings')
      .then((res) => {
        if (!active) return;
        const s = res.data?.settings || res.data || {};
        const desc = s.metaDescription || s.tagline || '';
        if (desc) {
          let tag = document.querySelector('meta[name="description"]');
          if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute('name', 'description');
            document.head.appendChild(tag);
          }
          tag.setAttribute('content', desc);
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  return null;
};

// Protected Admin Route Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-[#12151C] text-[#D3AE36] flex items-center justify-center font-mono">Verifying Credentials...</div>;
  if (!user) return <Navigate to="/admin/login" replace />;
  return children;
};

// Layout Wrapper for Public Pages
const PublicLayout = ({ children }) => {
  const { pathname } = useLocation();
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = windowHeight > 0 ? totalScroll / windowHeight : 0;
      setScrollProgress(scroll);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#D3AE36] via-[#F5E7B2] to-[#D3AE36] pointer-events-none transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(211,174,54,0.7)]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <Navbar />
      <ScrollTelemetryHUD />
      <main className="bg-[#F8F9FA] dark:bg-[#12151C] min-h-screen text-[#1E2025] dark:text-[#F8F9FA] transition-colors duration-200">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </main>
      <Footer />
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
      <PageContentProvider>
      <AuthProvider>
        <ScrollToTop />
        <SiteMetadataSync />
        <ErrorBoundary label="Application Route View">
          <Routes>
        {/* Public Visitor Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><ServicesPage /></PublicLayout>} />
        <Route path="/projects" element={<PublicLayout><Portfolio /></PublicLayout>} />
        <Route path="/projects/:slug" element={<PublicLayout><CaseStudyPage /></PublicLayout>} />
        <Route path="/experience" element={<PublicLayout><Experience /></PublicLayout>} />
        <Route path="/insights" element={<PublicLayout><InsightsPage /></PublicLayout>} />
        <Route path="/insights/:slug" element={<PublicLayout><InsightDetail /></PublicLayout>} />
        <Route path="/resources" element={<PublicLayout><ResourcesPage /></PublicLayout>} />
        <Route path="/testimonials" element={<PublicLayout><TestimonialsPage /></PublicLayout>} />
        <Route path="/faq" element={<PublicLayout><FaqPage /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

        {/* CMS Admin Auth & Management Routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/projects" element={<ProtectedRoute><ManageProjects /></ProtectedRoute>} />
        <Route path="/admin/services" element={<ProtectedRoute><ManageServices /></ProtectedRoute>} />
        <Route path="/admin/insights" element={<ProtectedRoute><ManageInsights /></ProtectedRoute>} />
        <Route path="/admin/testimonials" element={<ProtectedRoute><ManageTestimonials /></ProtectedRoute>} />
        <Route path="/admin/resources" element={<ProtectedRoute><ManageResources /></ProtectedRoute>} />
        <Route path="/admin/faqs" element={<ProtectedRoute><ManageFaqs /></ProtectedRoute>} />
        <Route path="/admin/pages" element={<ProtectedRoute><ManagePageContents /></ProtectedRoute>} />
        <Route path="/admin/pages/:pageKey" element={<ProtectedRoute><ManagePageContents /></ProtectedRoute>} />
        <Route path="/admin/inquiries" element={<ProtectedRoute><ManageInquiries /></ProtectedRoute>} />
        <Route path="/admin/media" element={<ProtectedRoute><ManageMedia /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Custom 404 Route */}
        <Route path="*" element={
          <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#12151C] text-[#1E2025] dark:text-[#F8F9FA] flex flex-col items-center justify-center p-6 text-center transition-colors">
            <h1 className="text-8xl font-extrabold text-[#D3AE36] font-mono">404</h1>
            <p className="text-xl font-bold uppercase tracking-wider mt-4 text-[#1E2025] dark:text-[#F8F9FA]">Structural Boundary Not Found</p>
            <p className="text-xs text-[#1E2025]/75 dark:text-[#F8F9FA]/70 mt-2 mb-6">The requested engineering route does not exist in the blueprint schema.</p>
            <a href="/" className="bg-[#D3AE36] text-[#12151C] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#C29F2F] transition-colors rounded-full shadow-md">
              Return to Homepage
            </a>
          </div>
        } />
        </Routes>
        </ErrorBoundary>
    </AuthProvider>
      </PageContentProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
