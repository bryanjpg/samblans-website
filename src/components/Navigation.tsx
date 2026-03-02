import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50);
  });

  const menuItems = [
    { label: 'About', href: '#about' },
    { label: 'Booking', href: '#booking' },
    { label: 'Gigs', href: '#calendar' },
    { label: 'Mixes', href: '#mixes' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(10, 10, 10, 0.95)'
          : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(0, 240, 255, 0.1)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="#"
            className="relative group"
            whileHover={{ scale: 1.02 }}
          >
            <span
              className="font-orbitron font-black text-xl md:text-2xl tracking-widest"
              style={{
                background: 'linear-gradient(135deg, #00f0ff, #ffffff, #9d00ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 10px rgba(0, 240, 255, 0.4))',
              }}
            >
              ⚡ SAMBLANS
            </span>
            <motion.div
              className="absolute -bottom-1 left-0 h-px bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="relative font-space text-sm font-medium tracking-wider text-gray-400 hover:text-white transition-colors group"
              >
                {item.label}
                <motion.div
                  className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-neon-cyan to-transparent"
                  initial={{ scaleX: 0, originX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </motion.a>
            ))}

            {/* Book Now CTA */}
            <motion.a
              href="#booking"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary px-5 py-2 rounded text-xs"
            >
              BOOK NOW
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5 group"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
              className="block w-full h-px bg-neon-cyan"
              style={{ boxShadow: '0 0 6px rgba(0, 240, 255, 0.8)' }}
            />
            <motion.span
              animate={{ opacity: isOpen ? 0 : 1, x: isOpen ? 20 : 0 }}
              className="block w-3/4 h-px bg-neon-purple"
              style={{ boxShadow: '0 0 6px rgba(157, 0, 255, 0.8)' }}
            />
            <motion.span
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
              className="block w-full h-px bg-neon-cyan"
              style={{ boxShadow: '0 0 6px rgba(0, 240, 255, 0.8)' }}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-1 border-t border-white/5">
            {menuItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: isOpen ? 0 : -20, opacity: isOpen ? 1 : 0 }}
                transition={{ delay: i * 0.05 }}
                className="block font-space text-gray-300 hover:text-neon-cyan py-3 px-2 transition-colors border-b border-white/5 last:border-0"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </motion.a>
            ))}
            <div className="pt-4">
              <a
                href="#booking"
                className="btn-primary block text-center py-3 rounded text-sm"
                onClick={() => setIsOpen(false)}
              >
                BOOK NOW
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
