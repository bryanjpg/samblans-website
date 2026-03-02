import { motion } from 'framer-motion';
import { useState } from 'react';

const inputClass = 'input-neon w-full px-4 py-3 rounded-lg text-white text-sm font-space';
const labelClass = 'block font-orbitron text-xs tracking-widest text-gray-400 mb-2 uppercase';

interface ContactMethod {
  icon: string;
  title: string;
  description: string;
  value: string;
  link: string;
  color: 'cyan' | 'purple' | 'gradient';
}

export default function Contact() {
  const [focused, setFocused] = useState<string | null>(null);
  const [msgSent, setMsgSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsgSent(true);
    setTimeout(() => setMsgSent(false), 5000);
  };

  const contactMethods: ContactMethod[] = [
    {
      icon: '📸',
      title: 'Instagram',
      description: 'Quick DMs & social',
      value: '@samblans',
      link: 'https://instagram.com/samblans',
      color: 'gradient',
    },
    {
      icon: '✉️',
      title: 'Booking Email',
      description: 'General inquiries',
      value: 'booking@samblans.com',
      link: 'mailto:booking@samblans.com',
      color: 'cyan',
    },
    {
      icon: '🤝',
      title: 'Management',
      description: 'Professional bookings',
      value: 'agent@samblans.com',
      link: 'mailto:agent@samblans.com',
      color: 'purple',
    },
  ];

  const colorStyles = {
    cyan: {
      border: 'rgba(0, 240, 255, 0.2)',
      hoverBorder: 'rgba(0, 240, 255, 0.5)',
      glow: '0 0 30px rgba(0, 240, 255, 0.15)',
      text: '#00f0ff',
      bg: 'rgba(0, 240, 255, 0.04)',
    },
    purple: {
      border: 'rgba(157, 0, 255, 0.2)',
      hoverBorder: 'rgba(157, 0, 255, 0.5)',
      glow: '0 0 30px rgba(157, 0, 255, 0.15)',
      text: '#c060ff',
      bg: 'rgba(157, 0, 255, 0.04)',
    },
    gradient: {
      border: 'rgba(255, 255, 255, 0.08)',
      hoverBorder: 'rgba(0, 240, 255, 0.35)',
      glow: '0 0 30px rgba(0, 240, 255, 0.1)',
      text: '#00f0ff',
      bg: 'rgba(20, 20, 20, 0.8)',
    },
  };

  const socialLinks = [
    { icon: '📸', label: 'Instagram', href: 'https://instagram.com/samblans' },
    { icon: '☁', label: 'SoundCloud', href: 'https://soundcloud.com/samblans' },
    { icon: '𝕏', label: 'Twitter/X', href: 'https://twitter.com/samblans' },
    { icon: '📺', label: 'YouTube', href: 'https://youtube.com/@samblans' },
  ];

  return (
    <div className="space-y-10">
      {/* Contact method cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {contactMethods.map((method, i) => {
          const s = colorStyles[method.color];
          return (
            <motion.a
              key={i}
              href={method.link}
              target={method.link.startsWith('http') ? '_blank' : undefined}
              rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative rounded-xl p-6 text-center cursor-pointer group transition-all duration-300 block"
              style={{
                background: `linear-gradient(135deg, ${s.bg}, rgba(5, 5, 5, 0.98))`,
                border: `1px solid ${s.border}`,
              }}
            >
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: s.glow, borderColor: s.hoverBorder }}
              />

              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                style={{
                  background: `${s.bg}`,
                  border: `1px solid ${s.border}`,
                  boxShadow: `0 0 20px ${s.bg}`,
                }}
              >
                {method.icon}
              </div>
              <h3 className="font-orbitron text-sm font-bold mb-1" style={{ color: s.text }}>
                {method.title}
              </h3>
              <p className="font-space text-xs text-gray-600 mb-3">{method.description}</p>
              <p className="font-mono text-xs group-hover:text-white transition-colors" style={{ color: s.text }}>
                {method.value}
              </p>
            </motion.a>
          );
        })}
      </div>

      {/* Divider */}
      <div className="section-divider" />

      {/* Contact form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="rounded-2xl p-8 md:p-10"
        style={{
          background: 'linear-gradient(135deg, rgba(18, 18, 18, 0.95), rgba(8, 8, 8, 0.98))',
          border: '1px solid rgba(0, 240, 255, 0.1)',
        }}
      >
        <h3 className="font-orbitron text-xl font-bold mb-8 text-center">
          <span style={{
            background: 'linear-gradient(135deg, #00f0ff, #ffffff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            SEND A MESSAGE
          </span>
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { id: 'cName', name: 'cName', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'cEmail', name: 'cEmail', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map((f) => (
              <div key={f.id} className="relative">
                <label className={labelClass}>{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  onFocus={() => setFocused(f.id)}
                  onBlur={() => setFocused(null)}
                  className={inputClass}
                  placeholder={f.placeholder}
                />
                <motion.div
                  animate={{ scaleX: focused === f.id ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-0 left-0 h-px w-full origin-left"
                  style={{ background: 'linear-gradient(90deg, #00f0ff, #9d00ff)', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
                />
              </div>
            ))}
          </div>

          <div className="relative">
            <label className={labelClass}>Subject</label>
            <input
              type="text"
              name="subject"
              onFocus={() => setFocused('subject')}
              onBlur={() => setFocused(null)}
              className={inputClass}
              placeholder="What's this about?"
            />
            <motion.div
              animate={{ scaleX: focused === 'subject' ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 left-0 h-px w-full origin-left"
              style={{ background: 'linear-gradient(90deg, #00f0ff, #9d00ff)', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
            />
          </div>

          <div className="relative">
            <label className={labelClass}>Message</label>
            <textarea
              name="message"
              rows={5}
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused(null)}
              className={`${inputClass} resize-none`}
              placeholder="Your message..."
            />
            <motion.div
              animate={{ scaleX: focused === 'message' ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-0 left-0 h-px w-full origin-left"
              style={{ background: 'linear-gradient(90deg, #00f0ff, #9d00ff)', boxShadow: '0 0 8px rgba(0, 240, 255, 0.8)' }}
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full py-4 rounded-lg text-sm"
          >
            SEND MESSAGE →
          </motion.button>

          {msgSent && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 rounded-lg text-center font-orbitron text-xs tracking-wider"
              style={{
                background: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                color: '#00f0ff',
              }}
            >
              ✓ MESSAGE SENT
            </motion.div>
          )}
        </form>
      </motion.div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex justify-center gap-4 flex-wrap"
      >
        {socialLinks.map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all duration-300"
            title={social.label}
            style={{
              background: 'rgba(20, 20, 20, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
            }}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}
