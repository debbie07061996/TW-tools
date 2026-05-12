import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MOODS = [
  { emoji: '😊', label: '還不錯', color: '#7D9B7A', bg: 'var(--green-light)' },
  { emoji: '😐', label: '普通普通', color: '#8A9BAA', bg: 'var(--blue-light)' },
  { emoji: '😤', label: '有點煩', color: '#C47A5A', bg: 'var(--warm-light)' },
  { emoji: '😔', label: '有點低落', color: '#9B8A7A', bg: 'var(--bg-sidebar)' },
  { emoji: '🥱', label: '累了', color: '#B5A898', bg: 'var(--bg)' },
]

const RESPONSES = {
  '😊': ['你今天狀態很好呢！', '這種感覺要好好珍惜', '保持下去！'],
  '😐': ['普通的一天，也是好日子', '平穩就是一種福氣', '今天可以的'],
  '😤': ['深呼吸，沒事的', '這很正常，你沒問題的', '喝杯水冷靜一下'],
  '😔': ['今天辛苦了', '明天會更好的', '你已經很努力了'],
  '🥱': ['早點休息吧', '身體最重要', '今天可以收工了'],
}

function todayKey() {
  const d = new Date()
  return `mood-${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

export default function MoodWidget() {
  const [selected, setSelected] = useState(null)
  const [response, setResponse] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem(todayKey())
    if (saved) {
      const m = MOODS.find(m => m.emoji === saved)
      if (m) {
        setSelected(m)
        const resps = RESPONSES[m.emoji]
        setResponse(resps[Math.floor(Math.random() * resps.length)])
      }
    }
  }, [])

  const select = (m) => {
    setSelected(m)
    localStorage.setItem(todayKey(), m.emoji)
    const resps = RESPONSES[m.emoji]
    setResponse(resps[Math.floor(Math.random() * resps.length)])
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
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base">🌈</span>
        <h3 className="text-sm font-bold" style={{ color: 'var(--text)' }}>今天心情如何？</h3>
      </div>

      <div className="flex justify-between mb-4">
        {MOODS.map(m => (
          <motion.button
            key={m.emoji}
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => select(m)}
            className="flex flex-col items-center gap-1 p-2 rounded-2xl transition-all"
            style={{
              background: selected?.emoji === m.emoji ? m.bg : 'transparent',
              border: `2px solid ${selected?.emoji === m.emoji ? m.color : 'transparent'}`,
            }}
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-xs" style={{ color: selected?.emoji === m.emoji ? m.color : 'var(--text-light)' }}>
              {m.label}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="px-3 py-2.5 rounded-xl text-sm text-center"
            style={{ background: selected.bg, color: selected.color }}
          >
            {response}
          </motion.div>
        )}
        {!selected && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-center py-1"
            style={{ color: 'var(--text-light)' }}
          >
            告訴我你今天的狀態 ☁️
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
