import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    venue: '',
    budget: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send data to your backend
    console.log('Booking inquiry:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', date: '', venue: '', budget: '', message: '' });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-8 shadow-neon"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Name */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
            placeholder="Your name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
            placeholder="your@email.com"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Preferred Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
          />
        </div>

        {/* Venue */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Venue Name *</label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
            placeholder="Club or festival name"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Budget Range *</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
          >
            <option value="">Select budget</option>
            <option value="1000-2500">€1,000 - €2,500</option>
            <option value="2500-5000">€2,500 - €5,000</option>
            <option value="5000-10000">€5,000 - €10,000</option>
            <option value="10000+">€10,000+</option>
          </select>
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-cyan-400 font-semibold mb-2">Event Type</label>
          <select
            name="eventType"
            className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
          >
            <option value="club">Club Night</option>
            <option value="festival">Festival</option>
            <option value="private">Private Event</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mb-6">
        <label className="block text-cyan-400 font-semibold mb-2">Additional Details</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth resize-none"
          placeholder="Tell us about your event..."
        />
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 240, 255, 0.8)' }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-black font-bold rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-smooth shadow-neon"
      >
        SEND BOOKING INQUIRY
      </motion.button>

      {/* Success Message */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-4 p-4 bg-green-900 bg-opacity-50 border border-green-500 rounded-lg text-green-300 text-center"
        >
          ✓ Booking inquiry sent! We'll get back to you soon.
        </motion.div>
      )}
    </motion.form>
  );
}
