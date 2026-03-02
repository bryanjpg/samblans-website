import { motion } from 'framer-motion';
import { useState } from 'react';

interface Mix {
  id: number;
  title: string;
  description: string;
  duration: string;
  year: number;
  bpm: string;
  plays: string;
  tags: string[];
  color: 'cyan' | 'purple' | 'gradient';
}

function WaveformVisual({ color }: { color: string }) {
  const bars = Array.from({ length: 40 }, (_, i) => ({
    height: Math.random() * 60 + 10,
    delay: i * 0.05,
  }));

  return (
    <div className="flex items-end gap-0.5 h-10 opacity-40">
      {bars.map((bar, i) => (
        <motion.div
          key={i}
          animate={{ scaleY: [1, Math.random() * 0.5 + 0.5, 1] }}
          transition={{
            duration: 1.5 + Math.random(),
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2,
          }}
          style={{
            width: '3px',
            height: `${bar.height}%`,
            background: color,
            borderRadius: '1px',
            transformOrigin: 'bottom',
          }}
        />
      ))}
    </div>
  );
}

export default function SoundCloud() {
  const [playing, setPlaying] = useState<number | null>(null);

  const mixes: Mix[] = [
    {
      id: 1, title: 'Dark Techno Sessions #42', description: 'Deep hypnotic beats recorded live at De School, Amsterdam',
      duration: '60:00', year: 2025, bpm: '136 BPM', plays: '12.4K', tags: ['techno', 'hypnotic', 'live'],
      color: 'cyan',
    },
    {
      id: 2, title: 'Amsterdam Warehouse Mix', description: 'Raw industrial techno energy. No mercy, no breaks.',
      duration: '90:00', year: 2025, bpm: '140 BPM', plays: '8.7K', tags: ['industrial', 'raw', 'warehouse'],
      color: 'purple',
    },
    {
      id: 3, title: 'Minimal Meditations Vol. 3', description: 'Introspective soundscapes for the late night wanderer.',
      duration: '45:00', year: 2024, bpm: '128 BPM', plays: '21.3K', tags: ['minimal', 'ambient', 'introspective'],
      color: 'gradient',
    },
    {
      id: 4, title: 'The Basement Sessions', description: 'A 2-hour hypnotic journey through underground techno.',
      duration: '120:00', year: 2024, bpm: '138 BPM', plays: '34.1K', tags: ['underground', 'hypnotic', 'journey'],
      color: 'cyan',
    },
  ];

  const colorStyles = {
    cyan: {
      border: 'rgba(0, 240, 255, 0.2)',
      hoverBorder: 'rgba(0, 240, 255, 0.5)',
      glow: 'rgba(0, 240, 255, 0.15)',
      text: '#00f0ff',
      wave: '#00f0ff',
      bg: 'rgba(0, 240, 255, 0.05)',
      btnBg: 'rgba(0, 240, 255, 0.1)',
      btnBorder: 'rgba(0, 240, 255, 0.4)',
    },
    purple: {
      border: 'rgba(157, 0, 255, 0.2)',
      hoverBorder: 'rgba(157, 0, 255, 0.5)',
      glow: 'rgba(157, 0, 255, 0.15)',
      text: '#c060ff',
      wave: '#9d00ff',
      bg: 'rgba(157, 0, 255, 0.05)',
      btnBg: 'rgba(157, 0, 255, 0.1)',
      btnBorder: 'rgba(157, 0, 255, 0.4)',
    },
    gradient: {
      border: 'rgba(0, 240, 255, 0.15)',
      hoverBorder: 'rgba(0, 240, 255, 0.4)',
      glow: 'rgba(0, 240, 255, 0.1)',
      text: '#00f0ff',
      wave: '#9d00ff',
      bg: 'rgba(0, 240, 255, 0.03)',
      btnBg: 'rgba(0, 240, 255, 0.08)',
      btnBorder: 'rgba(0, 240, 255, 0.35)',
    },
  };

  return (
    <div className="space-y-6">
      {/* SoundCloud Embed Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.95), rgba(10, 10, 10, 0.98))',
          border: '1px solid rgba(0, 240, 255, 0.1)',
        }}
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
              style={{ background: 'linear-gradient(135deg, #00f0ff, #9d00ff)' }}
            >
              ☁
            </div>
            <span className="font-orbitron text-sm text-white tracking-wider">SOUNDCLOUD</span>
          </div>
          <a
            href="https://soundcloud.com/samblans"
            target="_blank"
            rel="noopener noreferrer"
            className="font-space text-xs text-gray-500 hover:text-neon-cyan transition-colors"
          >
            @samblans →
          </a>
        </div>
        <div
          className="flex items-center justify-center py-16"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0, 240, 255, 0.04), transparent 70%)' }}
        >
          <div className="text-center">
            <div className="text-5xl mb-4 opacity-30">🎵</div>
            <p className="font-orbitron text-sm text-gray-600 tracking-wider">SOUNDCLOUD PLAYER</p>
            <p className="font-space text-xs text-gray-700 mt-2">Add your SoundCloud embed URL to activate</p>
          </div>
        </div>
      </motion.div>

      {/* Mixes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mixes.map((mix, index) => {
          const style = colorStyles[mix.color];
          const isPlaying = playing === mix.id;

          return (
            <motion.div
              key={mix.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="relative rounded-xl overflow-hidden cursor-pointer group transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${style.bg}, rgba(10, 10, 10, 0.98))`,
                border: `1px solid ${style.border}`,
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow: `0 0 40px ${style.glow}, inset 0 0 30px rgba(0, 0, 0, 0.5)`,
                  borderColor: style.hoverBorder,
                }}
              />

              <div className="p-6">
                {/* Play button + waveform row */}
                <div className="flex items-center gap-4 mb-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setPlaying(isPlaying ? null : mix.id)}
                    className="relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: isPlaying
                        ? style.text
                        : `linear-gradient(135deg, ${style.bg}, rgba(0,0,0,0.5))`,
                      border: `1px solid ${style.btnBorder}`,
                      boxShadow: isPlaying ? `0 0 20px ${style.glow}` : 'none',
                    }}
                  >
                    <span style={{ color: isPlaying ? '#000' : style.text, fontSize: '16px' }}>
                      {isPlaying ? '⏸' : '▶'}
                    </span>
                  </motion.button>

                  {/* Waveform or static bar */}
                  <div className="flex-1">
                    {isPlaying ? (
                      <WaveformVisual color={style.wave} />
                    ) : (
                      <div className="flex items-end gap-0.5 h-10 opacity-20">
                        {Array.from({ length: 40 }, (_, i) => (
                          <div
                            key={i}
                            style={{
                              width: '3px',
                              height: `${Math.sin(i * 0.5) * 30 + 40}%`,
                              background: style.wave,
                              borderRadius: '1px',
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <span className="font-mono text-xs text-gray-600">{mix.duration}</span>
                </div>

                {/* Title */}
                <h3 className="font-orbitron text-base font-bold mb-2 leading-tight" style={{ color: style.text }}>
                  {mix.title}
                </h3>
                <p className="font-space text-sm text-gray-500 mb-4 leading-relaxed">{mix.description}</p>

                {/* Meta row */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {mix.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-full tracking-wider"
                        style={{
                          background: style.bg,
                          color: style.text,
                          border: `1px solid ${style.border}`,
                          opacity: 0.7,
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-gray-600">{mix.bpm}</p>
                    <p className="font-mono text-xs text-gray-700">{mix.plays} plays</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center pt-4"
      >
        <motion.a
          href="https://soundcloud.com/samblans"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="btn-secondary inline-flex items-center gap-3 px-8 py-3 rounded-lg text-sm"
        >
          🎵 ALL MIXES ON SOUNDCLOUD
        </motion.a>
      </motion.div>
    </div>
  );
}
