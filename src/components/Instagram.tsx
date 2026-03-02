import { motion } from 'framer-motion';
import { useState } from 'react';

interface GalleryItem {
  id: number;
  label: string;
  icon: string;
  type: 'photo' | 'video' | 'reel';
  likes: string;
  colorHint: 'cyan' | 'purple' | 'neutral';
}

export default function Instagram() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    { id: 1, label: 'Berghain Set', icon: '🎧', type: 'photo', likes: '2.4K', colorHint: 'cyan' },
    { id: 2, label: 'De School Closing', icon: '🎶', type: 'video', likes: '1.8K', colorHint: 'purple' },
    { id: 3, label: 'Studio Session', icon: '🎛️', type: 'reel', likes: '5.2K', colorHint: 'neutral' },
    { id: 4, label: 'Awakenings 2025', icon: '⚡', type: 'photo', likes: '8.9K', colorHint: 'cyan' },
    { id: 5, label: 'Fabric London', icon: '🌑', type: 'photo', likes: '3.1K', colorHint: 'purple' },
    { id: 6, label: 'Producer Life', icon: '🎹', type: 'reel', likes: '12K', colorHint: 'cyan' },
    { id: 7, label: 'Tresor Berlin', icon: '🔊', type: 'photo', likes: '4.7K', colorHint: 'neutral' },
    { id: 8, label: 'Tour Bus Vibes', icon: '🚌', type: 'video', likes: '1.2K', colorHint: 'purple' },
    { id: 9, label: 'Sunrise Set', icon: '🌅', type: 'photo', likes: '9.3K', colorHint: 'cyan' },
  ];

  const colorMap = {
    cyan: {
      border: 'rgba(0, 240, 255, 0.2)',
      hoverBorder: 'rgba(0, 240, 255, 0.6)',
      glow: 'rgba(0, 240, 255, 0.3)',
      text: '#00f0ff',
      bg: 'radial-gradient(circle at 30% 30%, rgba(0, 240, 255, 0.12) 0%, rgba(0, 0, 0, 0.9) 70%)',
    },
    purple: {
      border: 'rgba(157, 0, 255, 0.2)',
      hoverBorder: 'rgba(157, 0, 255, 0.6)',
      glow: 'rgba(157, 0, 255, 0.3)',
      text: '#c060ff',
      bg: 'radial-gradient(circle at 70% 70%, rgba(157, 0, 255, 0.12) 0%, rgba(0, 0, 0, 0.9) 70%)',
    },
    neutral: {
      border: 'rgba(255, 255, 255, 0.07)',
      hoverBorder: 'rgba(0, 240, 255, 0.35)',
      glow: 'rgba(0, 240, 255, 0.15)',
      text: '#aaaaaa',
      bg: 'radial-gradient(circle at 50% 50%, rgba(40, 40, 40, 0.8) 0%, rgba(5, 5, 5, 0.95) 70%)',
    },
  };

  const typeBadge = { photo: '📷', video: '▶', reel: '🎬' };

  return (
    <div className="space-y-10">
      {/* Header / Follow CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-xl"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.8), rgba(10, 10, 10, 0.9))',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="flex items-center gap-4">
          {/* Profile avatar placeholder */}
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(157, 0, 255, 0.2))',
              border: '2px solid rgba(0, 240, 255, 0.4)',
              boxShadow: '0 0 20px rgba(0, 240, 255, 0.2)',
            }}
          >
            🎧
          </div>
          <div>
            <p className="font-orbitron text-sm font-bold text-white tracking-wider">@samblans</p>
            <p className="font-space text-xs text-gray-500 mt-0.5">Dark techno · Amsterdam</p>
          </div>
        </div>

        <div className="flex gap-8 text-center">
          {[{ val: '12.4K', label: 'Followers' }, { val: '340', label: 'Posts' }, { val: '1M+', label: 'Plays' }].map((stat) => (
            <div key={stat.label}>
              <p className="font-orbitron text-base font-bold" style={{ color: '#00f0ff', textShadow: '0 0 10px rgba(0, 240, 255, 0.5)' }}>
                {stat.val}
              </p>
              <p className="font-space text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <motion.a
          href="https://instagram.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary px-6 py-2.5 rounded-lg text-xs flex-shrink-0"
        >
          📷 FOLLOW
        </motion.a>
      </motion.div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
        {galleryItems.map((item, index) => {
          const colors = colorMap[item.colorHint];
          const isHovered = hoveredId === item.id;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (index % 9) * 0.06 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
              style={{
                background: colors.bg,
                border: `1px solid ${isHovered ? colors.hoverBorder : colors.border}`,
                boxShadow: isHovered ? `0 0 30px ${colors.glow}, 0 20px 40px rgba(0, 0, 0, 0.8)` : 'none',
                transition: 'all 0.3s ease',
              }}
            >
              {/* Grid lines texture */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(${colors.text}22 1px, transparent 1px),
                    linear-gradient(90deg, ${colors.text}22 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Center icon */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ scale: isHovered ? 1.2 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-4xl mb-2"
                >
                  {item.icon}
                </motion.div>
              </div>

              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-3"
                style={{
                  background: `linear-gradient(135deg, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.75))`,
                }}
              >
                <p className="font-orbitron text-xs font-bold text-center mb-2" style={{ color: colors.text }}>
                  {item.label}
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-gray-400">❤ {item.likes}</span>
                  <span className="font-mono text-[10px] text-gray-600">·</span>
                  <span className="text-xs">{typeBadge[item.type]}</span>
                </div>
              </motion.div>

              {/* Type badge corner */}
              <div
                className="absolute top-2 right-2 text-xs opacity-50"
                title={item.type}
              >
                {typeBadge[item.type]}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* View More */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <motion.a
          href="https://instagram.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary inline-flex items-center gap-3 px-8 py-3 rounded-lg text-sm"
        >
          📸 VIEW FULL GALLERY
        </motion.a>
      </motion.div>
    </div>
  );
}
