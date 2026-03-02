import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const inputClass = 'input-neon w-full px-4 py-3 rounded-lg text-white text-sm font-space';
const labelClass = 'block font-orbitron text-xs tracking-widest text-neon-cyan mb-2 uppercase';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    venue: '',
    budget: '',
    eventType: 'club',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking inquiry:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
    setFormData({ name: '', email: '', date: '', venue: '', budget: '', eventType: 'club', message: '' });
  };

  const fields = [
    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', col: 1 },
    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com', col: 1 },
    { id: 'date', label: 'Preferred Date', type: 'date', placeholder: '', col: 1 },
    { id: 'venue', label: 'Venue / Festival', type: 'text', placeholder: 'Club or festival name', col: 1 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative rounded-2xl overflow-hidden"
    >
      {/* Glow border */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(157, 0, 255, 0.15))',
          padding: '1px',
        }}
      >
        <div className="absolute inset-0 rounded-2xl bg-dark-card" />
      </div>

      <div
        className="relative rounded-2xl p-8 md:p-10"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.95) 0%, rgba(10, 10, 10, 0.98) 100%)',
          border: '1px solid rgba(0, 240, 255, 0.15)',
          boxShadow: '0 0 60px rgba(0, 240, 255, 0.05), 0 0 100px rgba(157, 0, 255, 0.03)',
        }}
      >
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-16 h-16 pointer-events-none">
          <div className="absolute top-0 left-0 w-px h-8 bg-neon-cyan opacity-40" />
          <div className="absolute top-0 left-0 h-px w-8 bg-neon-cyan opacity-40" />
        </div>
        <div className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-px h-8 bg-neon-purple opacity-40" />
          <div className="absolute bottom-0 right-0 h-px w-8 bg-neon-purple opacity-40" />
        </div>

        <form onSubmit={handleSubmit}>
          {/* Grid fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {fields.map((field) => (
              <div key={field.id} className="relative">
                <label className={labelClass}>{field.label}</label>
                <div className="relative">
                  <input
                    type={field.type}
                    name={field.id}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={handleChange}
                    onFocus={() => setFocused(field.id)}
                    onBlur={() => setFocused(null)}
                    required
                    className={inputClass}
                    placeholder={field.placeholder}
                    style={{ colorScheme: 'dark' }}
                  />
                  {/* Focus glow indicator */}
                  <motion.div
                    animate={{ scaleX: focused === field.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-0 left-0 h-px w-full origin-left"
                    style={{
                      background: 'linear-gradient(90deg, var(--cyan), var(--purple))',
                      boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)',
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Budget */}
            <div className="relative">
              <label className={labelClass}>Budget Range</label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
                onFocus={() => setFocused('budget')}
                onBlur={() => setFocused(null)}
                className={inputClass}
                style={{ colorScheme: 'dark' }}
              >
                <option value="" style={{ background: '#0a0a0a' }}>Select budget</option>
                <option value="1000-2500" style={{ background: '#0a0a0a' }}>€1,000 – €2,500</option>
                <option value="2500-5000" style={{ background: '#0a0a0a' }}>€2,500 – €5,000</option>
                <option value="5000-10000" style={{ background: '#0a0a0a' }}>€5,000 – €10,000</option>
                <option value="10000+" style={{ background: '#0a0a0a' }}>€10,000+</option>
              </select>
              <motion.div
                animate={{ scaleX: focused === 'budget' ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 h-px w-full origin-left"
                style={{ background: 'linear-gradient(90deg, var(--cyan), var(--purple))', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
              />
            </div>

            {/* Event Type */}
            <div className="relative">
              <label className={labelClass}>Event Type</label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                onFocus={() => setFocused('eventType')}
                onBlur={() => setFocused(null)}
                className={inputClass}
                style={{ colorScheme: 'dark' }}
              >
                <option value="club" style={{ background: '#0a0a0a' }}>Club Night</option>
                <option value="festival" style={{ background: '#0a0a0a' }}>Festival</option>
                <option value="rave" style={{ background: '#0a0a0a' }}>Rave / Warehouse</option>
                <option value="private" style={{ background: '#0a0a0a' }}>Private Event</option>
                <option value="other" style={{ background: '#0a0a0a' }}>Other</option>
              </select>
              <motion.div
                animate={{ scaleX: focused === 'eventType' ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-0 left-0 h-px w-full origin-left"
                style={{ background: 'linear-gradient(90deg, var(--cyan), var(--purple))', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-8 relative">
            <label className={labelClass}>Additional Details</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused(null)}
              rows={5}
              className={`${inputClass} resize-none`}
              placeholder="Tell us about your event — expected crowd size, set duration, technical requirements..."
            />
            <motion.div
              animate={{ scaleX: focused === 'message' ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 left-0 h-px w-full origin-left"
              style={{ background: 'linear-gradient(90deg, var(--cyan), var(--purple))', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
            />
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full py-4 rounded-lg font-orbitron font-bold text-sm tracking-widest overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(157, 0, 255, 0.1))',
              border: '1px solid rgba(0, 240, 255, 0.5)',
              color: '#00f0ff',
            }}
          >
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(157, 0, 255, 0.15))',
                boxShadow: 'inset 0 0 30px rgba(0, 240, 255, 0.1)',
              }}
            />
            <span className="relative z-10">⚡ SEND BOOKING INQUIRY</span>
          </motion.button>

          {/* Success */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-4 p-4 rounded-lg text-center"
                style={{
                  background: 'rgba(0, 240, 255, 0.05)',
                  border: '1px solid rgba(0, 240, 255, 0.3)',
                  boxShadow: '0 0 20px rgba(0, 240, 255, 0.1)',
                }}
              >
                <p className="font-orbitron text-sm text-neon-cyan tracking-wider">
                  ✓ INQUIRY SENT — WE'LL BE IN TOUCH SOON
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
}
