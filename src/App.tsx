import { motion } from 'framer-motion';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import GigCalendar from './components/GigCalendar';
import SoundCloud from './components/SoundCloud';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import './index.css';

// Reusable section header
function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      {/* Label tag */}
      <div className="inline-flex items-center gap-3 mb-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-neon-cyan opacity-50" />
        <span className="font-mono text-xs tracking-[0.4em] uppercase text-neon-cyan opacity-60">{label}</span>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-neon-cyan opacity-50" />
      </div>

      <h2
        className="font-orbitron font-black text-4xl sm:text-5xl md:text-6xl leading-tight"
        style={{ letterSpacing: '0.05em' }}
      >
        <span
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #00f0ff 60%, #9d00ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 0.2))',
          }}
        >
          {title}
        </span>
      </h2>

      {subtitle && (
        <p className="font-space text-gray-500 mt-4 max-w-lg mx-auto text-sm">{subtitle}</p>
      )}

      {/* Underline */}
      <div
        className="mx-auto mt-6"
        style={{
          height: '1px',
          width: '80px',
          background: 'linear-gradient(90deg, transparent, #00f0ff, #9d00ff, transparent)',
          boxShadow: '0 0 10px rgba(0, 240, 255, 0.3)',
        }}
      />
    </motion.div>
  );
}

// Bio / About section content
function BioSection() {
  const traits = [
    { icon: '🎛️', label: 'Producer', desc: 'Original tracks & edits' },
    { icon: '🎧', label: 'DJ', desc: '200+ shows worldwide' },
    { icon: '📻', label: 'Residencies', desc: 'De School, Amsterdam' },
    { icon: '🌍', label: 'Touring', desc: '15+ countries' },
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 50%, rgba(157, 0, 255, 0.05) 0%, transparent 60%)',
        }}
      />
      <div className="grid-bg absolute inset-0 pointer-events-none opacity-30" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeader label="About" title="THE ARTIST" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="font-space text-lg text-gray-300 leading-relaxed">
              Born in the underground, raised in the warehouse.{' '}
              <span className="text-neon-cyan font-medium">SAMBLANS</span> is a dark techno producer
              and DJ based in Amsterdam, crafting hypnotic beats that move bodies and blur the line
              between music and experience.
            </p>
            <p className="font-space text-base text-gray-500 leading-relaxed">
              With over 8 years shaping the European underground scene, residencies at some of the
              continent's finest techno institutions, and a production style rooted in raw industrial
              textures and pulsing minimalism — every set is a journey through the darkness.
            </p>
            <p className="font-space text-base text-gray-500 leading-relaxed">
              From intimate club nights to massive festival stages, the mission remains the same:{' '}
              <span className="text-neon-purple font-medium">total sonic immersion.</span>
            </p>

            {/* Social proof chips */}
            <div className="flex flex-wrap gap-3 pt-4">
              {['Berghain', 'Awakenings', 'fabric', 'De School', 'Sonar'].map((venue) => (
                <span
                  key={venue}
                  className="font-mono text-xs px-3 py-1.5 rounded-full tracking-wider"
                  style={{
                    background: 'rgba(0, 240, 255, 0.05)',
                    border: '1px solid rgba(0, 240, 255, 0.2)',
                    color: 'rgba(0, 240, 255, 0.7)',
                  }}
                >
                  {venue}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Trait cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.label}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="relative rounded-xl p-6 text-center group transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(18, 18, 18, 0.9), rgba(8, 8, 8, 0.95))',
                  border: '1px solid rgba(0, 240, 255, 0.1)',
                }}
              >
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: '0 0 30px rgba(0, 240, 255, 0.1), inset 0 0 20px rgba(0, 240, 255, 0.03)' }}
                />
                <div className="text-3xl mb-3">{trait.icon}</div>
                <p className="font-orbitron text-sm font-bold text-white mb-1">{trait.label}</p>
                <p className="font-space text-xs text-gray-600">{trait.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Section wrapper with consistent styling
function Section({
  id, children, variant = 'dark',
}: {
  id?: string;
  children: React.ReactNode;
  variant?: 'dark' | 'surface';
}) {
  return (
    <section
      id={id}
      className="relative py-24 px-4 sm:px-6 lg:px-8"
      style={{
        background: variant === 'surface'
          ? 'linear-gradient(180deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)'
          : '#0a0a0a',
      }}
    >
      {children}
    </section>
  );
}

function App() {
  return (
    <div
      className="text-white min-h-screen overflow-x-hidden"
      style={{ background: '#0a0a0a' }}
    >
      {/* Scan line effect */}
      <div className="scan-line" />

      {/* Navigation */}
      <Navigation />

      {/* Hero */}
      <Hero />

      {/* Divider */}
      <div className="section-divider" />

      {/* About / Bio */}
      <BioSection />

      <div className="section-divider" />

      {/* Booking Form */}
      <Section id="booking" variant="surface">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            label="Booking"
            title="BOOK SAMBLANS"
            subtitle="Fill out the form below and we'll get back to you within 48 hours."
          />
          <BookingForm />
        </div>
      </Section>

      <div className="section-divider" />

      {/* Gig Calendar */}
      <Section id="calendar" variant="dark">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Live"
            title="UPCOMING GIGS"
            subtitle="Catch SAMBLANS live across Europe's underground circuit."
          />
          <GigCalendar />
        </div>
      </Section>

      <div className="section-divider" />

      {/* Mixes */}
      <Section id="mixes" variant="surface">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Audio"
            title="MIXES"
            subtitle="Selected recordings from the studio and live sets."
          />
          <SoundCloud />
        </div>
      </Section>

      <div className="section-divider" />

      {/* Gallery */}
      <Section id="gallery" variant="dark">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Gallery"
            title="MOMENTS"
            subtitle="From the club to the festival, behind the decks."
          />
          <Instagram />
        </div>
      </Section>

      <div className="section-divider" />

      {/* Contact */}
      <Section id="contact" variant="surface">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            label="Contact"
            title="GET IN TOUCH"
            subtitle="For bookings, press inquiries, and collaborations."
          />
          <Contact />
        </div>
      </Section>

      {/* Footer */}
      <footer
        className="relative py-12 px-4"
        style={{
          background: '#060606',
          borderTop: '1px solid rgba(0, 240, 255, 0.08)',
        }}
      >
        {/* Top glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.3), rgba(157, 0, 255, 0.3), transparent)',
          }}
        />

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p
                className="font-orbitron font-black text-xl tracking-widest mb-1"
                style={{
                  background: 'linear-gradient(135deg, #00f0ff, #9d00ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                SAMBLANS
              </p>
              <p className="font-mono text-xs text-gray-700 tracking-wider">Dark Techno · Amsterdam · EST. 2017</p>
            </div>

            <div className="flex gap-6">
              {['Booking', 'Gigs', 'Mixes', 'Gallery', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="font-space text-xs text-gray-600 hover:text-neon-cyan transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>

            <p className="font-mono text-xs text-gray-700">© 2025 SAMBLANS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
