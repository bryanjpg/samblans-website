import { motion } from 'framer-motion';

export default function SoundCloud() {
  const mixes = [
    {
      id: 1,
      title: 'Dark Techno Sessions #42',
      description: '60 min mix | Deep hypnotic beats',
      year: 2025,
    },
    {
      id: 2,
      title: 'Amsterdam Warehouse Mix',
      description: '90 min mix | Raw techno energy',
      year: 2025,
    },
    {
      id: 3,
      title: 'Minimal Meditations',
      description: '45 min mix | Introspective soundscape',
      year: 2024,
    },
    {
      id: 4,
      title: 'The Basement Sessions',
      description: '120 min mix | Hypnotic journey',
      year: 2024,
    },
  ];

  return (
    <div className="space-y-8">
      {/* SoundCloud Embed Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-8 text-center"
      >
        <p className="text-gray-400 mb-4">Embed SoundCloud player here</p>
        <div className="w-full h-400 bg-gray-800 border border-cyan-900 rounded-lg flex items-center justify-center">
          <div>
            <div className="text-4xl mb-4">🎵</div>
            <p className="text-gray-500">SoundCloud Playlist Widget</p>
            <p className="text-gray-600 text-sm">Add your SoundCloud profile URL</p>
          </div>
        </div>
      </motion.div>

      {/* Mixes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mixes.map((mix, index) => (
          <motion.div
            key={mix.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-900 border-opacity-50 rounded-lg p-6 cursor-pointer group"
          >
            {/* Play button */}
            <div className="mb-4 relative">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                ▶
              </div>
            </div>

            <h3 className="text-xl font-bold text-neon mb-2">{mix.title}</h3>
            <p className="text-gray-400 text-sm mb-2">{mix.description}</p>
            <p className="text-gray-500 text-xs">{mix.year}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
