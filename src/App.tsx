import { motion } from 'framer-motion';
import Hero from './components/Hero';
import BookingForm from './components/BookingForm';
import GigCalendar from './components/GigCalendar';
import SoundCloud from './components/SoundCloud';
import Instagram from './components/Instagram';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import './index.css';

function App() {

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* About/Bio Section */}
      <section className="relative min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-neon">SAMBLANS</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Dark techno producer and DJ. Crafting hypnotic beats that move bodies and minds. 
              Residencies at Europe's finest techno temples.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-neon"
          >
            BOOK SAMBLANS
          </motion.h2>
          <BookingForm />
        </div>
      </section>

      {/* Gig Calendar */}
      <section id="calendar" className="min-h-screen bg-gradient-to-b from-black to-[#0a0a0a] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-neon"
          >
            UPCOMING GIGS
          </motion.h2>
          <GigCalendar />
        </div>
      </section>

      {/* Mixes Section */}
      <section id="mixes" className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-neon"
          >
            MIXES
          </motion.h2>
          <SoundCloud />
        </div>
      </section>

      {/* Instagram Feed */}
      <section id="instagram" className="min-h-screen bg-gradient-to-b from-black to-[#0a0a0a] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-neon"
          >
            GALLERY
          </motion.h2>
          <Instagram />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12 text-neon"
          >
            GET IN TOUCH
          </motion.h2>
          <Contact />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-cyan-900 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 SAMBLANS. All rights reserved.</p>
          <p className="text-sm mt-2">Dark Techno | Amsterdam</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
