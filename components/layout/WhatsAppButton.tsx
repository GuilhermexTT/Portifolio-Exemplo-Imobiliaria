'use client';

import { MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export function WhatsAppButton() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [showTooltip, setShowTooltip] = useState(false);
  const [visible, setVisible] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setVisible(true);
      return;
    }

    const checkVisibility = () => {
      const isMobile = window.innerWidth < 768;
      if (!isMobile) {
        setVisible(true);
        return;
      }
      // On mobile home page, show WhatsApp button only after ScrollExpand reaches ~85-100% or after leaving Hero
      const threshold = window.innerHeight * 0.85;
      setVisible(window.scrollY > threshold);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility);
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [isHome]);

  const handleClick = () => {
    const message = encodeURIComponent(
      'Olá! Gostaria de conversar com um corretor da Ville Imóveis sobre oportunidades imobiliárias.'
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
        >
          {/* Floating Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.95 }}
                className="hidden sm:flex items-center px-4 py-2 bg-navy-950 text-white rounded-xl shadow-2xl border border-gold-500/30 text-xs font-medium"
              >
                <span>Falar com especialista no WhatsApp</span>
                <div className="w-2 h-2 bg-navy-950 rotate-45 absolute -right-1 border-t border-r border-gold-500/30" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.button
            onClick={handleClick}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/20 relative group"
            aria-label="Falar pelo WhatsApp"
          >
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-white" />
            </span>
            <MessageCircle className="w-7 h-7 fill-current" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
