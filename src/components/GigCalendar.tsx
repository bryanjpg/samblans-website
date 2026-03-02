import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Gig {
  id: number;
  date: Date;
  venue: string;
  city: string;
  country: string;
  countryFlag: string;
  time: string;
  type: string;
  featured?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

function getTimeLeft(date: Date): TimeLeft {
  const diff = date.getTime() - Date.now();
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
  };
}

function CountdownTimer({ date }: { date: Date }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(date));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(date)), 60000);
    return () => clearInterval(timer);
  }, [date]);

  return (
    <div className="flex gap-3 items-center">
      {[
        { val: timeLeft.days, label: 'D' },
        { val: timeLeft.hours, label: 'H' },
        { val: timeLeft.minutes, label: 'M' },
      ].map(({ val, label }) => (
        <div key={label} className="text-center">
          <div
            className="font-mono text-xl font-bold"
            style={{
              color: '#00f0ff',
              textShadow: '0 0 10px rgba(0, 240, 255, 0.8)',
            }}
          >
            {String(val).padStart(2, '0')}
          </div>
          <div className="font-mono text-[10px] text-gray-600 tracking-widest">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function GigCalendar() {
  const [gigs, setGigs] = useState<Gig[]>([]);

  useEffect(() => {
    const today = new Date();
    const d = (days: number) => new Date(today.getTime() + days * 86400000);

    setGigs([
      { id: 1, date: d(5), venue: 'De School', city: 'Amsterdam', country: 'Netherlands', countryFlag: '🇳🇱', time: '23:00 – 05:00', type: 'Club Night', featured: true },
      { id: 2, date: d(12), venue: 'Berghain', city: 'Berlin', country: 'Germany', countryFlag: '🇩🇪', time: '00:00 – 06:00', type: 'Club Night', featured: true },
      { id: 3, date: d(19), venue: 'fabric', city: 'London', country: 'United Kingdom', countryFlag: '🇬🇧', time: '22:00 – 05:00', type: 'Club Night' },
      { id: 4, date: d(28), venue: 'Awakenings Festival', city: 'Amsterdam', country: 'Netherlands', countryFlag: '🇳🇱', time: '16:00 – 23:00', type: 'Festival' },
      { id: 5, date: d(45), venue: 'Tresor', city: 'Berlin', country: 'Germany', countryFlag: '🇩🇪', time: '23:00 – 07:00', type: 'Club Night' },
      { id: 6, date: d(60), venue: 'Sonar Festival', city: 'Barcelona', country: 'Spain', countryFlag: '🇪🇸', time: '01:00 – 06:00', type: 'Festival' },
    ]);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {gigs.map((gig, index) => (
        <motion.div
          key={gig.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.08 }}
          viewport={{ once: true }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative group rounded-xl overflow-hidden cursor-pointer transition-all duration-300"
          style={{
            background: gig.featured
              ? 'linear-gradient(135deg, rgba(0, 240, 255, 0.08) 0%, rgba(157, 0, 255, 0.06) 100%)'
              : 'linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(10, 10, 10, 0.98) 100%)',
            border: gig.featured
              ? '1px solid rgba(0, 240, 255, 0.25)'
              : '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
            style={{
              boxShadow: gig.featured
                ? 'inset 0 0 40px rgba(0, 240, 255, 0.08), 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 240, 255, 0.2)'
                : 'inset 0 0 30px rgba(0, 240, 255, 0.05), 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 25px rgba(0, 240, 255, 0.1)',
            }}
          />

          {/* Featured badge */}
          {gig.featured && (
            <div
              className="absolute top-0 right-0 px-3 py-1 text-[10px] font-orbitron font-bold tracking-widest"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.3), rgba(157, 0, 255, 0.3))',
                color: '#00f0ff',
              }}
            >
              FEATURED
            </div>
          )}

          <div className="p-6">
            {/* Date header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <p
                  className="font-orbitron text-xs tracking-[0.3em] mb-1"
                  style={{ color: gig.featured ? '#00f0ff' : '#666' }}
                >
                  {gig.type.toUpperCase()}
                </p>
                <p className="font-space text-xs text-gray-500">
                  {gig.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
              <CountdownTimer date={gig.date} />
            </div>

            {/* Divider */}
            <div
              className="h-px mb-5"
              style={{
                background: gig.featured
                  ? 'linear-gradient(90deg, rgba(0, 240, 255, 0.4), transparent)'
                  : 'rgba(255, 255, 255, 0.05)',
              }}
            />

            {/* Venue */}
            <h3
              className="font-orbitron text-lg font-bold mb-1 leading-tight"
              style={{
                color: gig.featured ? '#ffffff' : '#e0e0e0',
                textShadow: gig.featured ? '0 0 20px rgba(0, 240, 255, 0.3)' : 'none',
              }}
            >
              {gig.venue}
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <span>{gig.countryFlag}</span>
              <span className="font-space text-sm text-gray-400">{gig.city}, {gig.country}</span>
            </div>

            <div className="flex items-center gap-2 mb-5">
              <span className="text-xs opacity-50">⏰</span>
              <span className="font-mono text-xs text-gray-500">{gig.time}</span>
            </div>

            {/* Ticket button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2.5 rounded-lg font-orbitron text-xs tracking-widest transition-all duration-300"
              style={{
                background: gig.featured
                  ? 'linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(157, 0, 255, 0.1))'
                  : 'rgba(255, 255, 255, 0.03)',
                border: gig.featured
                  ? '1px solid rgba(0, 240, 255, 0.4)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                color: gig.featured ? '#00f0ff' : '#888',
              }}
            >
              GET TICKETS →
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
