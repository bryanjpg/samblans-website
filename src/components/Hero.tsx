import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900 via-transparent to-transparent"></div>
      </div>

      {/* Mouse-follow glow effect */}
      <motion.div
        animate={{
          x: mousePosition.x - 150,
          y: mousePosition.y - 150,
        }}
        transition={{ type: 'spring', damping: 30, mass: 0.2 }}
        className="absolute w-72 h-72 bg-cyan-900 rounded-full blur-3xl opacity-20 pointer-events-none"
      ></motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 leading-tight">
            <span className="text-white">DARK</span>
            <br />
            <span className="text-neon animate-glow">TECHNO</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 mb-12"
        >
          <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto">
            Amsterdam-based DJ producer. Hypnotic beats. Immersive soundscapes.
          </p>
        </motion.div>

        {/* DJ Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
            {/* Neon border effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            
            {/* Image placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg border-2 border-cyan-900 border-opacity-50 flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <div className="text-6xl mb-2">🎧</div>
                <p className="text-gray-400">DJ Photo</p>
                <p className="text-gray-500 text-sm">1920 × 1920px</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.8)' }}
            className="px-8 py-4 bg-cyan-600 text-black font-bold rounded-lg hover:bg-cyan-500 transition-smooth shadow-neon"
          >
            BOOK NOW
          </motion.a>
          <motion.a
            href="#mixes"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
            className="px-8 py-4 border-2 border-cyan-600 text-cyan-400 font-bold rounded-lg hover:bg-cyan-900 hover:bg-opacity-20 transition-smooth"
          >
            LISTEN MIXES
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-cyan-600 text-2xl">↓</div>
      </motion.div>
    </section>
  );
}
