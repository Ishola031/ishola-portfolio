
'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiHome,
  FiUser,
  FiLayers,
  FiFolder,
  FiMail,
} from 'react-icons/fi';

// ==========================================
// NAVIGATION LINKS
// ==========================================

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Journey', href: '#journey', id: 'journey' },
  { name: 'FAQ', href: '#faq', id: 'faq' },
];

const mobileLinks = [
  { name: 'Home', href: '#home', id: 'home', icon: FiHome },
  { name: 'About', href: '#about', id: 'about', icon: FiUser },
  { name: 'Services', href: '#services', id: 'services', icon: FiLayers },
  { name: 'Projects', href: '#projects', id: 'projects', icon: FiFolder },
  { name: 'Contact', href: '#contact', id: 'contact', icon: FiMail },
];

const allSections = [
  ...navLinks.map((link) => link.id),
  'contact',
];

// ==========================================
// FIND THE VISIBLE SECTION
// ==========================================

const getVisibleSection = (id) => {
  if (typeof document === 'undefined') return null;

  return [...document.querySelectorAll('main section[id]')].find(
    (section) =>
      section.id === id &&
      section.getBoundingClientRect().height > 0
  ) || null;
};

// ==========================================
// NAVBAR COMPONENT
// ==========================================

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  // ==========================================
  // ACTIVE SECTION AND NAVBAR SCROLL EFFECT
  // ==========================================

  useEffect(() => {
    let ticking = false;

    const updateNavbar = () => {
      const scrollPosition = window.scrollY;
      const marker = window.innerHeight * 0.35;

      setScrolled(scrollPosition > 30);

      const pageBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (pageBottom) {
        setActiveSection('contact');
        ticking = false;
        return;
      }

      let currentSection = 'home';
      let closestDistance = Infinity;

      allSections.forEach((id) => {
        const section = getVisibleSection(id);

        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= marker && rect.bottom > marker) {
          currentSection = id;
          closestDistance = 0;
        } else if (
          closestDistance !== 0 &&
          rect.top <= marker
        ) {
          const distance = marker - rect.bottom;

          if (distance < closestDistance) {
            closestDistance = distance;
            currentSection = id;
          }
        }
      });

      setActiveSection(currentSection);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    updateNavbar();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // ==========================================
  // AUTO-HIDE MOBILE SIDE NAVIGATION
  // ==========================================

  useEffect(() => {
    let hideTimer;

    const handleMobileScroll = () => {
      const homeSection = getVisibleSection('home');

      // Hide navigation while viewing the Hero section
      if (homeSection) {
        const heroBottom =
          homeSection.getBoundingClientRect().bottom;

        if (heroBottom > window.innerHeight * 0.5) {
          setShowMobileNav(false);
          clearTimeout(hideTimer);
          return;
        }
      }

      // Hide navigation while the full-screen menu is open
      if (menuOpen) {
        setShowMobileNav(false);
        clearTimeout(hideTimer);
        return;
      }

      // Show navigation when scrolling starts
      setShowMobileNav(true);

      // Hide navigation when scrolling stops
      clearTimeout(hideTimer);

      hideTimer = setTimeout(() => {
        setShowMobileNav(false);
      }, 1200);
    };

    window.addEventListener('scroll', handleMobileScroll, {
      passive: true,
    });

    handleMobileScroll();

    return () => {
      window.removeEventListener('scroll', handleMobileScroll);
      clearTimeout(hideTimer);
    };
  }, [menuOpen]);

  // ==========================================
  // MOBILE MENU BODY SCROLL LOCK
  // ==========================================

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // ==========================================
  // NAVIGATION HANDLER
  // ==========================================

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
    setShowMobileNav(false);

    const section = getVisibleSection(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    // Update URL without triggering native anchor navigation
    window.history.replaceState(null, '', `#${id}`);
  };

  // ==========================================
  // NAVIGATION LINK RENDERER
  // ==========================================

  const renderNavLink = (link, index, mobile = false) => {
    const isActive = activeSection === link.id;

    if (mobile) {
      return (
        <motion.a
          key={link.id}
          href={link.href}
          onClick={(event) => {
            event.preventDefault();
            handleNavigation(link.id);
          }}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          className={`flex items-center justify-between border-b border-white/[0.07] py-4 text-2xl font-medium ${
            isActive
              ? 'text-[#01bb88]'
              : 'text-[#D5DBD7]'
          }`}
        >
          {link.name}

          {/* <span className="text-xs text-[#626B65]">
            {String(index + 1).padStart(2, '0')}
          </span> */}
        </motion.a>
      );
    }

    return (
      <a
        key={link.id}
        href={link.href}
        onClick={(event) => {
          event.preventDefault();
          handleNavigation(link.id);
        }}
        className={`group relative py-2 text-[13px] font-medium transition-colors duration-300 ${
          isActive
            ? 'text-[#01bb88]'
            : 'text-[#929B95] hover:text-white'
        }`}
      >
        {link.name}

        <span
          className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#01bb88] transition-all duration-300 ${
            isActive
              ? 'w-full'
              : 'w-0 group-hover:w-full'
          }`}
        />
      </a>
    );
  };

  // ==========================================
  // REUSABLE CONTACT NAVIGATION
  // ==========================================

  const handleContactNavigation = (event) => {
    event.preventDefault();
    handleNavigation('contact');
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      {/* ==========================================
          MAIN NAVBAR
      ========================================== */}

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed inset-x-0 top-0 z-50 px-5 transition-all duration-300 md:px-10 lg:px-16 ${
          scrolled
            ? 'border-b border-white/6 bg-[#090D0B]/90 py-4 shadow-lg shadow-black/10 backdrop-blur-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              handleNavigation('home');
            }}
            className="relative z-50 text-2xl font-bold tracking-tighter text-white"
          >
            ishola<span className="text-[#01bb88]">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link, index) =>
              renderNavLink(link, index)
            )}
          </div>

          {/* Desktop Contact Button */}
          <a
            href="#contact"
            onClick={handleContactNavigation}
            className={`group hidden items-center gap-3 rounded-full border px-5 py-3 text-xs font-semibold transition-all duration-300 lg:flex ${
              activeSection === 'contact'
                ? 'border-[#01bb88] bg-[#01bb88] text-[#06130E]'
                : 'border-[#01bb88]/40 bg-[#01bb88]/8 text-[#01bb88] hover:border-[#01bb88] hover:bg-[#01bb88] hover:text-[#06130E]'
            }`}
          >
            Get in Touch

            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white transition-colors hover:border-[#01bb88]/50 hover:text-[#01bb88] lg:hidden"
          >
            {menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
          </button>
        </nav>
      </motion.header>

      {/* ==========================================
          MOBILE FULL-SCREEN MENU
      ========================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#090D0B] px-7 pb-10 pt-28 lg:hidden"
          >
            <div className="flex flex-1 flex-col justify-center">
              <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#626B65]">
                Navigation
              </p>

              <div>
                {navLinks.map((link, index) =>
                  renderNavLink(link, index, true)
                )}
              </div>
            </div>

            <a
              href="#contact"
              onClick={handleContactNavigation}
              className={`flex items-center justify-between rounded-xl px-6 py-5 text-sm font-semibold transition-all duration-300 ${
                activeSection === 'contact'
                  ? 'bg-white text-[#06130E]'
                  : 'bg-[#01bb88] text-[#06130E]'
              }`}
            >
              Let's work together
              <FiArrowUpRight size={20} />
            </a>

            <p className="mt-6 text-center text-[10px] tracking-widest text-[#626B65]">
              SOFTWARE DEVELOPER & GRAPHIC DESIGNER
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================
          MOBILE RIGHT-SIDE ICON NAVIGATION
      ========================================== */}

      <AnimatePresence>
        {showMobileNav && !menuOpen && (
          <motion.nav
            initial={{ opacity: 0, x: 25, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 25, scale: 0.9 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            aria-label="Mobile section navigation"
            className="fixed right-3 top-1/2 z-40 -translate-y-1/2 rounded-full border border-white/8 bg-[#111915]/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {mobileLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigation(link.id);
                    }}
                    aria-label={link.name}
                    title={link.name}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-[#01bb88] text-[#06130E]'
                        : 'text-[#89938D] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
