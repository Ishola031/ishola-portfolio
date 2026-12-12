'use client';

import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';

const navigation = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Get in Touch', href: '#contact', id: 'contact' },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Ishola031',
    icon: FiGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: FiLinkedin,
  },
  {
    label: 'Email',
    href: 'mailto:your-email@example.com',
    icon: FiMail,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Find section by ID
  const getVisibleSection = (id) => {
    if (typeof document === 'undefined') return null;

    const section = document.getElementById(id);

    if (!section || section.getBoundingClientRect().height <= 0) {
      return null;
    }

    return section;
  };

  // Same navigation method used in Navbar
  const handleNavigation = (event, id) => {
    event.preventDefault();

    const section = getVisibleSection(id);

    if (!section) {
      console.error(`Section with ID "${id}" was not found.`);
      return;
    }

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    // Update URL without triggering native anchor navigation
    window.history.replaceState(null, '', `#${id}`);
  };

  // Back to top
  const handleBackToTop = (event) => {
    handleNavigation(event, 'home');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#070A08] px-6 pb-8 pt-20 text-white md:px-12 lg:px-20">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-14 pb-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr] lg:gap-20">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#home"
              onClick={(event) => handleNavigation(event, 'home')}
              className="inline-block text-3xl font-bold tracking-tighter"
            >
              ishola<span className="text-[#01bb88]">.</span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-8 text-[#89918C]">
              Software developer and graphic designer passionate about
              building meaningful digital experiences through creativity,
              technology and thoughtful design.
            </p>

            <a
              href="#contact"
              onClick={(event) => handleNavigation(event, 'contact')}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#01bb88] transition-colors hover:text-white"
            >
              Let's build something together

              <FiArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#626B65]">
              Navigation
            </h3>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) =>
                      handleNavigation(event, item.id)
                    }
                    className="text-sm text-[#89918C] transition-colors duration-300 hover:text-[#01bb88]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#626B65]">
              Elsewhere
            </h3>

            <div className="space-y-5">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.label === 'Email' ? undefined : '_blank'
                    }
                    rel="noopener noreferrer"
                    className="group flex w-fit items-center gap-3 text-sm text-[#89918C] transition-colors duration-300 hover:text-[#01bb88]"
                  >
                    <Icon size={17} />

                    {social.label}

                    <FiArrowUpRight
                      size={14}
                      className="opacity-0 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Large Brand Text */}
        {/* <div className="overflow-hidden border-b border-white/[0.08] pb-8">
          <p className="select-none text-center text-[16vw] font-bold leading-[0.85] tracking-[-0.09em] text-white/[0.035] md:text-[13vw]">
            ISHOLA.
          </p>
        </div> */}

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-6 pt-8 text-center md:flex-row md:text-left">

          <p className="text-xs text-[#626B65]">
            © {currentYear} Ishola. All rights reserved.
          </p>

          <p className="text-xs text-[#626B65]">
            Designed & built with{' '}
            <span className="text-[#01bb88]">♥</span> by Ishola.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group flex items-center gap-2 text-xs font-medium text-[#89918C] transition-colors hover:text-[#01bb88]"
          >
            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all group-hover:border-[#01bb88] group-hover:bg-[#01bb88] group-hover:text-[#06130E]">
              <FiArrowUp size={15} />
            </span>
          </button>

        </div>
      </div>
    </footer>
  );
}