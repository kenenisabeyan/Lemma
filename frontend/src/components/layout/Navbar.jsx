import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Moon, 
  Sun, 
  ArrowUpRight, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { useFetch } from '../../hooks/useFetch';
import { usePageContent } from '../../context/PageContentContext';
import { resolveSectionMedia } from '../../utils/pageContentSchema';
import lemmaImg from '../../assets/lemma.JPG';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { section } = usePageContent('global');
  const navCms = section('headerNav');

  // Fetch settings for dynamic name & avatar
  const { data: settingsData } = useFetch('/settings', {
    settings: {
      engineerName: 'Lemma',
      title: 'Civil Eng 5th Year | ASTU',
      avatarUrl: lemmaImg
    }
  });

  const settings = settingsData?.settings || settingsData || {};
  const brandName = navCms.brandName || 'Lemma';
  const brandSubtitle = navCms.brandSubtitle || 'CIVIL ENG | ASTU';
  const avatarImage = resolveSectionMedia(navCms.avatarImage, settings.avatarUrl || lemmaImg);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = Array.isArray(navCms.navLinks) && navCms.navLinks.length > 0
    ? navCms.navLinks
    : [
        { num: '01', name: 'Home', path: '/' },
        { num: '02', name: 'About & Brotherhood', path: '/about' },
        { num: '03', name: 'Projects', path: '/projects' },
        { num: '04', name: 'Services', path: '/services' },
        { num: '05', name: 'Experience', path: '/experience' },
        { num: '06', name: 'Contact', path: '/contact#contact-form' }
      ];

  return (
    <>
      {/* Top Header Bar */}
      <header 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-0 border-transparent border-b-0 outline-none ${
          scrolled 
            ? 'bg-[#FFFFFF]/95 dark:bg-[#12151C]/95 backdrop-blur-xl shadow-[0_4px_25px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.4)] py-3 sm:py-3.5' 
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left Brand: Avatar + Online Dot + Name & Subtitle */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Home"
          >
            {/* Avatar with Live Green Status Dot */}
            <div className="relative shrink-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-zinc-300 dark:border-[#31394D] shadow-sm group-hover:scale-105 transition-transform">
                <img 
                  src={avatarImage} 
                  alt={brandName}
                  className="w-full h-full object-cover" 
                />
              </div>
              {/* Online Green Indicator Dot */}
              <span className="absolute bottom-0 right-0 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white dark:border-[#12151C]"></span>
              </span>
            </div>

            {/* Name + Subtitle in Gold */}
            <div className="flex flex-col text-left">
              <span className="font-extrabold tracking-wider text-sm sm:text-base text-[#1E2025] dark:text-[#F8F9FA] group-hover:text-[#D3AE36] dark:group-hover:text-[#D3AE36] transition-colors leading-tight">
                {brandName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#D3AE36] uppercase mt-0.5 leading-none">
                {brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Right Action Buttons: Circular Theme Toggle + Circular Menu Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            
            {/* Theme Toggle Circular Pill */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-[#1E2025] dark:text-[#F8F9FA] hover:scale-105 active:scale-95 transition-all focus:outline-none cursor-pointer"
              title={isDark ? "Light mode" : "Dark mode"}
            >
              {isDark ? (
                <Sun size={17} className="text-[#D3AE36]" />
              ) : (
                <Moon size={17} className="text-[#1E2025]" />
              )}
            </button>

            {/* Menu Toggle Circular Pill */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-[#F8F9FA] hover:scale-105 active:scale-95 transition-all focus:outline-none cursor-pointer"
              title="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </div>

        </div>
      </header>

      {/* Modern High-End Slide-Over Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-sm"
            />

            {/* Slide-in Menu Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative z-10 w-full max-w-md bg-[#FFFFFF] dark:bg-[#12151C] shadow-2xl h-full flex flex-col justify-between overflow-y-auto p-6 sm:p-8"
            >
              {/* Drawer Top */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-black/5 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <img 
                      src={avatarImage} 
                      alt={brandName}
                      className="w-10 h-10 rounded-full object-cover border border-[#D3AE36]/60" 
                    />
                    <div>
                      <h3 className="font-extrabold text-sm text-[#1E2025] dark:text-[#F8F9FA]">{brandName}</h3>
                      <p className="text-[10px] font-bold tracking-wider text-[#D3AE36] uppercase">
                        {brandSubtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-black/[0.04] dark:bg-white/[0.06] text-[#1E2025] dark:text-[#F8F9FA] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Status Badge */}
                <div className="my-5 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-emerald-500/10 text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{navCms.statusBadge}</span>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-1 mt-4">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path || (link.path.startsWith('/contact') && location.pathname === '/contact');
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => {
                          setMenuOpen(false);
                          if (link.path.includes('#')) {
                            const id = link.path.split('#')[1];
                            if (location.pathname === '/contact' || location.pathname.startsWith('/contact')) {
                              const el = document.getElementById(id);
                              if (el) {
                                const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
                                window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
                              }
                            }
                          }
                        }}
                        className={`group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'bg-[#D3AE36]/15 dark:bg-[#D3AE36]/20 text-[#D3AE36] font-bold'
                            : 'text-[#1E2025] dark:text-[#F8F9FA]/80 hover:bg-zinc-100 dark:hover:bg-[#232936] hover:text-[#D3AE36]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs opacity-50">{link.num}</span>
                          <span className="text-base font-semibold tracking-wide uppercase">{link.name}</span>
                        </div>
                        <ChevronRight 
                          size={16} 
                          className={`transition-transform ${
                            isActive 
                              ? 'text-[#D3AE36] translate-x-1' 
                              : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                          }`} 
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-6 mt-6 border-t border-black/5 dark:border-white/5 flex flex-col gap-3">
                {user && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-[#F8F9FA] hover:text-[#D3AE36]"
                  >
                    <User size={14} /> Admin CMS Portal
                  </Link>
                )}

                <button
                  onClick={() => {
                    setMenuOpen(false);
                    if (location.pathname === '/contact' || location.pathname.startsWith('/contact')) {
                      const el = document.getElementById('contact-form') || document.getElementById('contact-channels-and-form');
                      if (el) {
                        const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
                        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
                      }
                    } else {
                      navigate('/contact#contact-form');
                    }
                  }}
                  className="rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] active:scale-95 text-[#12151C] py-3.5 px-6 font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#D3AE36]/25 flex items-center justify-center gap-2"
                >
                  {navCms.drawerCtaLabel} <ArrowUpRight size={14} />
                </button>

                <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-mono pt-2">
                  <span>{navCms.campusTag}</span>
                  <span>{navCms.timezoneTag}</span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
