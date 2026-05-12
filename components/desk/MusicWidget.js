import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TRACKS = [
  { id: 'lofi',   label: 'Lo-fi 工作音樂', icon: '🎵', desc: '柔和節拍，提升專注', color: '#7D9B7A', ytId: 'jfKfPfyJRdk' },
  { id: 'rain',   label: '下雨聲',          icon: '🌧️', desc: '療癒雨聲，清除雜念', color: '#8A9BAA', ytId: 'yIQd2Ya0Ziw' },
  { id: 'cafe',   label: '咖啡廳環境音',    icon: '☕', desc: '溫暖人聲，不孤單',   color: '#C47A5A', ytId: 'DVDs-bLD_hI' },
  { id: 'night',  label: '深夜工作環境',    icon: '🌙', desc: '靜謐夜晚，沉浸其中', color: '#9B8A7A', ytId: 'rUxyKA_-grg' },
]

export default function MusicWidget() {
  const [playing, setPlaying] = useState(null)
  const [expanded, setExpanded] = useState(false)

  const play = (track) => {
    if (playing?.id === track.id) {
      setPlaying(null)
    } else {
      setPlaying(track)
    }
  }

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 12px var(--shadow)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <motion.span
            animate={playing ? { rotate: 360 } : { rotate: 0 }}
            transition={playing ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
            className="text-base inline-block"
          >
            🎵
          </motion.span>
          <h3 className="text-sm font-bold" style={{ color: 'var(--text)' }}>療癒音樂</h3>
        </div>
        {playing && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: 'var(--green-light)', color: 'var(--green)' }}
          >
            ▶ 播放中
          </motion.span>
        )}
      </div>

      {/* Track list */}
      <div className="space-y-2 mb-3">
        {TRACKS.map(track => (
          <motion.button
            key={track.id}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => play(track)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-left"
            style={{
              background: playing?.id === track.id ? `${track.color}22` : 'var(--bg)',
              border: `1.5px solid ${playing?.id === track.id ? track.color : 'var(--border)'}`,
            }}
          >
            <span className="text-lg w-6 text-center">{track.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>{track.label}</p>
              <p className="text-xs" style={{ color: 'var(--text-light)' }}>{track.desc}</p>
            </div>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs shrink-0"
              style={{ background: playing?.id === track.id ? track.color : 'var(--border)' }}
            >
              {playing?.id === track.id ? '⏸' : '▶'}
            </div>
          </motion.button>
        ))}
      </div>

      {/* YouTube embed (hidden when playing) */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden rounded-xl"
          >
            <iframe
              key={playing.id}
              width="100%"
              height="80"
              src={`https://www.youtube-nocookie.com/embed/${playing.ytId}?autoplay=1&controls=1&modestbranding=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media"
              allowFullScreen
              className="rounded-xl"
              style={{ border: 'none', display: 'block' }}
            />
            <p className="text-xs text-center mt-1.5" style={{ color: 'var(--text-light)' }}>
              音樂由 YouTube 提供
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
