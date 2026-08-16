'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Imóveis', href: '/imoveis' },
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Contato', href: '/contato' },
  ];

  // Determine styling based on page and scroll position
  const isTransparent = isHome && !scrolled;

  const headerBgClass = isTransparent
    ? 'bg-transparent text-white border-b border-white/10'
    : isHome
    ? 'bg-navy-950/90 text-white backdrop-blur-md shadow-lg border-b border-navy-800/80'
    : 'bg-white/95 text-navy-900 backdrop-blur-md shadow-sm border-b border-gray-100';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${headerBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-24">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3.5 focus:outline-none">
              {/* Minimalist Architectural Gold Symbol */}
              <div className="relative w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-navy-900 border border-gold-500/40 group-hover:border-gold-400 shadow-sm transition-all duration-300 shrink-0 overflow-hidden">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-gold-400 group-hover:scale-105 transition-transform duration-300 shrink-0"
                  style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px' }}
                >
                  {/* Clean architectural icon */}
                  <path
                    d="M3 21H21"
                    stroke="#C9953D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5 21V7L12 3L19 7V21"
                    stroke="#C9953D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 21V12H15V21"
                    stroke="#C9953D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="12"
                    y1="7"
                    x2="12"
                    y2="9"
                    stroke="#C9953D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Logo Typography */}
              <div className="flex flex-col">
                <span
                  className={`font-serif tracking-[0.25em] text-lg sm:text-xl font-bold uppercase transition-colors ${
                    isTransparent || isHome ? 'text-white' : 'text-navy-900'
                  }`}
                >
                  Ville
                </span>
                <span className="text-[9px] sm:text-[10px] tracking-[0.35em] uppercase font-light text-gold-400 -mt-1 font-sans">
                  Imóveis
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3 py-2 text-sm tracking-wide font-medium transition-colors duration-200 group ${
                      isActive
                        ? isTransparent || isHome
                          ? 'text-gold-400 font-semibold'
                          : 'text-gold-600 font-semibold'
                        : isTransparent || isHome
                        ? 'text-gray-200 hover:text-white'
                        : 'text-gray-700 hover:text-navy-900'
                    }`}
                  >
                    {link.name}

                    {/* Active/Hover Golden Underline */}
                    {isActive ? (
                      <motion.span
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    ) : (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gold-400/60 group-hover:w-4/5 transition-all duration-300" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 active:scale-95"
              >
                Fale Conosco
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2.5 rounded-lg transition-colors focus:outline-none ${
                  isTransparent || isHome
                    ? 'text-white hover:bg-white/10'
                    : 'text-navy-900 hover:bg-gray-100'
                }`}
                aria-label="Abrir menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-gold-400" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-20 sm:top-24 z-30 bg-navy-950/98 backdrop-blur-xl border-t border-navy-800 flex flex-col justify-between p-6 md:hidden"
          >
            <div className="space-y-4 pt-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block py-3 px-4 rounded-xl text-lg font-serif tracking-wide transition-colors ${
                      isActive
                        ? 'bg-gold-500/15 text-gold-400 font-bold border-l-4 border-gold-400'
                        : 'text-gray-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="space-y-4 pt-6 border-t border-navy-800">
              <div className="text-xs text-gray-400 space-y-2">
                <div className="flex items-center gap-2 text-gray-300">
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>(11) 99999-9999</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <MessageSquare className="w-4 h-4 text-gold-400" />
                  <span>contato@villeimoveis.com.br</span>
                </div>
              </div>

              <Link
                href="/contato"
                className="w-full flex items-center justify-center py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gold-500 text-white shadow-gold text-center"
              >
                Fale Conosco
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
