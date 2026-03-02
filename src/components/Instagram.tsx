import { motion } from 'framer-motion';

export default function Instagram() {
  const galleryItems = Array(9).fill(null).map((_, i) => ({
    id: i + 1,
    title: `Gallery ${i + 1}`,
  }));

  return (
    <div className="space-y-8">
      {/* Instagram Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <p className="text-gray-400 mb-4">Follow on Instagram</p>
        <a
          href="https://instagram.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-black font-bold rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-smooth shadow-neon"
        >
          <span>📸</span> @samblans
        </a>
      </motion.div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: (index % 9) * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
            className="relative aspect-square bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-cyan-900 border-opacity-50 rounded-lg overflow-hidden cursor-pointer group"
          >
            {/* Image placeholder */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 via-gray-900 to-black">
              <div className="text-center opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-gray-500 text-sm">Post {item.id}</p>
              </div>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-white text-3xl">♥</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Instagram Embed Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-8 text-center mt-12"
      >
        <p className="text-gray-400 mb-4">Instagram Feed Embed</p>
        <div className="w-full h-96 bg-gray-800 border border-cyan-900 rounded-lg flex items-center justify-center">
          <div>
            <div className="text-4xl mb-4">📸</div>
            <p className="text-gray-500">Instagram Feed Widget</p>
            <p className="text-gray-600 text-sm">Add Instagram feed API integration</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
