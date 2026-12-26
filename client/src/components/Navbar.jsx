import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ExternalLink } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Details', href: '/details' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const activeIndicatorHref = hoveredHref ?? pathname;

  return (
    <>
      {/* Subtle Top Gradient Vignette */}
      <div className="fixed top-0 left-0 w-full h-36 bg-gradient-to-b from-black/80 via-black/35 to-transparent z-[90] pointer-events-none" />

      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 w-full z-[100] flex justify-center py-5 md:py-7 px-4 pointer-events-none"
      >
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between w-full max-w-7xl h-14 md:h-16 px-5 sm:px-7 md:px-10 rounded-full border transition-all duration-500 ${
            isScrolled
              ? 'bg-[#080808]/95 backdrop-blur-2xl border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.65)]'
              : 'bg-[#080808]/45 backdrop-blur-md border-white/10'
          }`}
        >
          {/* 1. Logo */}
          <Link
            to="/"
            aria-label="Hamza Kayani Home"
            className="flex items-center shrink-0 focus:outline-none"
          >
            <img
              src={logo}
              alt="Trade Alpha Zone Logo"
              className="h-8 md:h-10 w-auto object-contain brightness-110 contrast-125"
            />
          </Link>

          {/* 2. Desktop Links */}
          <div
            className="hidden md:flex items-center gap-8 lg:gap-12"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = pathname === link.href;
              const showLine = activeIndicatorHref === link.href;

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  className={`relative text-[10px] tracking-[0.38em] uppercase transition-colors duration-300 font-medium py-1.5 ${
                    isCurrent ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {link.name}
                  {showLine && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-[#0066FF] shadow-[0_0_10px_#0066FF]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* 3. External CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://tradealphazone.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 group relative px-5 md:px-6 py-2 rounded-full border border-[#0066FF]/45 overflow-hidden transition-all duration-300 hover:border-[#0066FF] hover:shadow-[0_0_22px_rgba(0,102,255,0.35)]"
            >
              <span className="absolute inset-0 bg-[#0066FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 text-[9px] tracking-[0.25em] font-bold uppercase text-white flex items-center gap-1.5">
                Trade Alpha Zone <ExternalLink size={11} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              className="md:hidden text-white/85 hover:text-[#0066FF] transition-colors p-1.5 cursor-pointer"
            >
              <Menu size={22} />
            </button>
          </div>
        </motion.div>
      </nav>

      {/* 4. Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[110] bg-[#080808] flex flex-col p-8 sm:p-10 md:hidden justify-between border-l border-white/10"
          >
            <div>
              <div className="flex items-center justify-between">
                <img
                  src={logo}
                  alt="Trade Alpha Zone Logo"
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="text-white/60 hover:text-white p-2 cursor-pointer"
                >
                  <X size={28} strokeWidth={1.25} />
                </button>
              </div>

              <div className="flex flex-col gap-6 mt-12">
                {NAV_LINKS.map((link) => {
                  const isCurrent = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={() => setIsOpen(false)}
                      className={`text-3xl sm:text-4xl font-light tracking-tighter uppercase italic transition-colors ${
                        isCurrent
                          ? 'text-[#0066FF]'
                          : 'text-white/90 hover:text-[#0066FF]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <a
                href="https://tradealphazone.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs tracking-[0.2em] text-[#0066FF] uppercase font-semibold hover:brightness-125 transition-all"
              >
                <span>Visit Main Website</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
