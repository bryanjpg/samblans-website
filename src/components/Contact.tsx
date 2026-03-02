import { motion } from 'framer-motion';

export default function Contact() {
  const contactMethods = [
    {
      icon: '💬',
      title: 'Instagram DM',
      description: 'Quick messages',
      value: '@samblans',
      link: 'https://instagram.com/samblans',
    },
    {
      icon: '✉️',
      title: 'Email',
      description: 'Booking inquiries',
      value: 'booking@samblans.com',
      link: 'mailto:booking@samblans.com',
    },
    {
      icon: '🔗',
      title: 'Booking Agent',
      description: 'Professional inquiries',
      value: 'agent@samblans.com',
      link: 'mailto:agent@samblans.com',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Contact Methods */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactMethods.map((method, index) => (
          <motion.a
            key={index}
            href={method.link}
            target={method.link.startsWith('http') ? '_blank' : undefined}
            rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-6 text-center cursor-pointer group"
          >
            <div className="text-4xl mb-4">{method.icon}</div>
            <h3 className="text-xl font-bold text-neon mb-2">{method.title}</h3>
            <p className="text-gray-400 text-sm mb-3">{method.description}</p>
            <p className="text-cyan-400 font-semibold group-hover:text-cyan-300 transition-colors">
              {method.value}
            </p>
          </motion.a>
        ))}
      </div>

      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-8"
      >
        <h3 className="text-2xl font-bold text-neon mb-6 text-center">Send a Message</h3>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-cyan-400 font-semibold mb-2">Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-cyan-400 font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-cyan-400 font-semibold mb-2">Subject</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth"
              placeholder="What's this about?"
            />
          </div>

          <div>
            <label className="block text-cyan-400 font-semibold mb-2">Message</label>
            <textarea
              rows={5}
              className="w-full px-4 py-3 bg-gray-800 border border-cyan-900 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-neon transition-smooth resize-none"
              placeholder="Your message..."
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 240, 255, 0.8)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-black font-bold rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-smooth shadow-neon"
          >
            SEND MESSAGE
          </motion.button>
        </form>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex justify-center gap-6 pt-8"
      >
        <motion.a
          href="https://instagram.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-3xl text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          📷
        </motion.a>
        <motion.a
          href="https://soundcloud.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-3xl text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          🎵
        </motion.a>
        <motion.a
          href="https://twitter.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2 }}
          className="text-3xl text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          𝕏
        </motion.a>
      </motion.div>
    </div>
  );
}
