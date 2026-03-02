import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Gig {
  id: number;
  date: Date;
  venue: string;
  city: string;
  country: string;
  time: string;
  daysUntil: number;
}

export default function GigCalendar() {
  const [gigs, setGigs] = useState<Gig[]>([]);

  useEffect(() => {
    // Sample upcoming gigs
    const today = new Date();
    const sampleGigs: Gig[] = [
      {
        id: 1,
        date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000),
        venue: 'Café de Dokter',
        city: 'Amsterdam',
        country: 'Netherlands',
        time: '23:00 - 04:00',
        daysUntil: 7,
      },
      {
        id: 2,
        date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000),
        venue: 'Berghain',
        city: 'Berlin',
        country: 'Germany',
        time: '22:00 - 06:00',
        daysUntil: 14,
      },
      {
        id: 3,
        date: new Date(today.getTime() + 21 * 24 * 60 * 60 * 1000),
        venue: 'Fabric',
        city: 'London',
        country: 'United Kingdom',
        time: '23:00 - 05:00',
        daysUntil: 21,
      },
      {
        id: 4,
        date: new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000),
        venue: 'Awakenings Festival',
        city: 'Amsterdam',
        country: 'Netherlands',
        time: '18:00 - 23:00',
        daysUntil: 30,
      },
    ];

    setGigs(sampleGigs);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {gigs.map((gig, index) => (
        <motion.div
          key={gig.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
          className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-6 overflow-hidden group cursor-pointer"
        >
          {/* Countdown badge */}
          <div className="absolute top-4 right-4 bg-cyan-600 text-black font-bold px-3 py-1 rounded-full text-sm">
            {gig.daysUntil}d
          </div>

          {/* Gig details */}
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-neon mb-2">{gig.venue}</h3>

            <div className="space-y-2 text-gray-300 text-sm mb-4">
              <p className="flex items-center">
                <span className="text-cyan-400 mr-2">📍</span>
                {gig.city}, {gig.country}
              </p>
              <p className="flex items-center">
                <span className="text-cyan-400 mr-2">🕐</span>
                {gig.date.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
                {' '}• {gig.time}
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-2 bg-cyan-600 text-black font-semibold rounded-lg hover:bg-cyan-500 transition-smooth"
            >
              DETAILS
            </motion.button>
          </div>

          {/* Glow effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        </motion.div>
      ))}
    </div>
  );
}
