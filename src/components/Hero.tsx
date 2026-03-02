import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Particle animation canvas
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string; life: number; maxLife: number;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#00f0ff', '#9d00ff', '#ffffff', '#00f0ff', '#9d00ff'];

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: Math.random() * 300 + 200,
    });

    // Init particles
    for (let i = 0; i < 120; i++) {
      particles.push(createParticle());
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const opacity = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawConnections();

      particles = particles.filter(p => p.life < p.maxLife);
      while (particles.length < 120) {
        particles.push(createParticle());
      }

      particles.forEach(p => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const lifeRatio = p.life / p.maxLife;
        const fadeIn = lifeRatio < 0.1 ? lifeRatio / 0.1 : 1;
        const fadeOut = lifeRatio > 0.8 ? 1 - (lifeRatio - 0.8) / 0.2 : 1;
        const opacity = p.opacity * fadeIn * fadeOut;

        // Draw glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gradient.addColorStop(0, p.color.replace(')', `, ${opacity})`).replace('rgb', 'rgba').replace('#00f0ff', `rgba(0, 240, 255, ${opacity})`).replace('#9d00ff', `rgba(157, 0, 255, ${opacity})`).replace('#ffffff', `rgba(255, 255, 255, ${opacity})`));
        gradient.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.color === '#00f0ff') {
          ctx.fillStyle = `rgba(0, 240, 255, ${opacity})`;
        } else if (p.color === '#9d00ff') {
          ctx.fillStyle = `rgba(157, 0, 255, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.5})`;
        }
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="particle-canvas" style={{ width: '100%', height: '100%' }} />;
}

// Pulsing orbs in background
function PulsingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Cyan orb - left */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 top-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Purple orb - right */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -right-40 bottom-1/4 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(157, 0, 255, 0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Center glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.15) 0%, rgba(157, 0, 255, 0.08) 50%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 15,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient grid-bg"
    >
      {/* Animated particles */}
      <div className="absolute inset-0">
        <ParticleCanvas />
      </div>

      {/* Pulsing orbs */}
      <PulsingOrbs />

      {/* Horizontal scan lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 240, 255, 0.5) 2px, rgba(0, 240, 255, 0.5) 3px)',
          backgroundSize: '100% 4px',
        }}
      />

      {/* Mouse-parallax container */}
      <motion.div
        style={{ y, opacity }}
        animate={{ x: mousePos.x * 0.3, y: mousePos.y * 0.3 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20"
      >
        {/* Pre-title tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-cyan opacity-60" />
          <span className="font-mono text-xs tracking-[0.4em] uppercase text-neon-cyan opacity-80">
            Dark Techno · Amsterdam
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-cyan opacity-60" />
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <h1
            className="font-orbitron font-black leading-none select-none"
            style={{ fontSize: 'clamp(4rem, 14vw, 12rem)' }}
          >
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #00f0ff 40%, #9d00ff 80%, #ffffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 30px rgba(0, 240, 255, 0.5)) drop-shadow(0 0 60px rgba(157, 0, 255, 0.3))',
                letterSpacing: '0.08em',
              }}
            >
              SAMBLANS
            </span>
          </h1>
        </motion.div>

        {/* Animated underline bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8"
          style={{
            height: '2px',
            width: '60%',
            background: 'linear-gradient(90deg, transparent, #00f0ff, #9d00ff, transparent)',
            boxShadow: '0 0 20px rgba(0, 240, 255, 0.5), 0 0 40px rgba(157, 0, 255, 0.3)',
          }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-space text-lg sm:text-xl md:text-2xl text-gray-300 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Hypnotic beats.{' '}
          <span className="text-neon-cyan font-medium">Immersive soundscapes.</span>{' '}
          Dark techno from the underground.
        </motion.p>

        {/* DJ Image / Visual placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative mx-auto mb-12"
          style={{ width: 'min(320px, 80vw)', height: 'min(320px, 80vw)' }}
        >
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid transparent',
              backgroundImage: 'conic-gradient(from 0deg, transparent, rgba(0, 240, 255, 0.8), transparent, rgba(157, 0, 255, 0.8), transparent)',
              backgroundOrigin: 'border-box',
              WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'destination-out',
              maskComposite: 'exclude',
              borderWidth: '2px',
            }}
          />
          {/* Inner glow ring */}
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-4 rounded-full"
            style={{
              border: '1px solid rgba(0, 240, 255, 0.3)',
              boxShadow: '0 0 30px rgba(0, 240, 255, 0.3), inset 0 0 30px rgba(0, 240, 255, 0.1)',
            }}
          />
          {/* Image area */}
          <div
            className="absolute inset-8 rounded-full overflow-hidden flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle at 30% 30%, rgba(0, 240, 255, 0.1) 0%, rgba(157, 0, 255, 0.1) 50%, rgba(0,0,0,0.8) 100%)',
              border: '1px solid rgba(0, 240, 255, 0.2)',
            }}
          >
            <div className="text-center">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-7xl mb-3 select-none"
              >
                🎧
              </motion.div>
              <p className="font-mono text-xs tracking-widest text-neon-cyan opacity-60 uppercase">DJ Photo</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary px-10 py-4 rounded-lg text-sm sm:text-base w-full sm:w-auto text-center"
          >
            ⚡ BOOK NOW
          </motion.a>
          <motion.a
            href="#mixes"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-secondary px-10 py-4 rounded-lg text-sm sm:text-base w-full sm:w-auto text-center"
          >
            ▶ LISTEN MIXES
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex justify-center gap-8 sm:gap-16 mt-16 pt-8 border-t border-white/5"
        >
          {[
            { value: '200+', label: 'SHOWS' },
            { value: '15+', label: 'COUNTRIES' },
            { value: '8', label: 'YEARS' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-orbitron text-2xl sm:text-3xl font-black text-neon-cyan">{stat.value}</p>
              <p className="font-mono text-xs tracking-[0.3em] text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs tracking-[0.3em] text-gray-600 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-neon-cyan to-transparent"
        />
      </motion.div>
    </section>
  );
}
