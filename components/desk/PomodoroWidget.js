import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MODES = [
  { key: 'focus', label: '專注', duration: 25 * 60, color: 'var(--green)', emoji: '🎯' },
  { key: 'break', label: '短休', duration: 5 * 60, color: 'var(--warm)', emoji: '☕' },
  { key: 'long', label: '長休', duration: 15 * 60, color: 'var(--blue)', emoji: '🌿' },
]

const FOCUS_MSGS = ['專注中，加油！', '深呼吸，繼續', '你在燃燒生命', '這叫做努力']
const BREAK_MSGS = ['休息一下吧', '喝點水', '起來走走', '眼睛也要休息']

const R = 48
const CIRC = 2 * Math.PI * R

export default function PomodoroWidget() {
  const [modeIdx, setModeIdx] = useState(0)
  const [remaining, setRemaining] = useState(MODES[0].duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)
  const ref = useRef(null)

  const mode = MODES[modeIdx]
  const progress = remaining / mode.duration
  const offset = CIRC * progress

  useEffect(() => {
    setRemaining(mode.duration)
    setRunning(false)
  }, [modeIdx, mode.duration])

  useEffect(() => {
    if (!running) return
    ref.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(ref.current)
          setRunning(false)
          if (modeIdx === 0) setSessions(s => s + 1)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(ref.current)
  }, [running, modeIdx])

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setMsgIdx(i => (i + 1) % 4), 8000)
    return () => clearInterval(t)
  }, [running])

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0')
  const secs = String(remaining % 60).padStart(2, '0')
  const msgs = modeIdx === 0 ? FOCUS_MSGS : BREAK_MSGS

  const reset = () => { setRunning(false); setRemaining(mode.duration) }

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 12px var(--shadow)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-base">⏱️</span>
          <h3 className="text-sm font-bold" style={{ color: 'var(--text)' }}>番茄鐘</h3>
        </div>
        {sessions > 0 && (
          <span className="text-xs" style={{ color: 'var(--text-light)' }}>
            今日 {sessions} 個番茄 🍅
          </span>
        )}
      </div>

      {/* Mode selector */}
      <div className="flex gap-1.5 mb-4">
        {MODES.map((m, i) => (
          <button
            key={m.key}
            onClick={() => setModeIdx(i)}
            className="flex-1 py-1.5 rounded-xl text-xs font-medium transition-all"
            style={{
              background: modeIdx === i ? m.color : 'var(--bg)',
              color: modeIdx === i ? 'white' : 'var(--text-mid)',
              border: `1.5px solid ${modeIdx === i ? m.color : 'var(--border)'}`,
            }}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      {/* SVG ring timer */}
      <div className="flex flex-col items-center mb-4">
        <div className="relative">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r={R} fill="none" stroke="var(--border)" strokeWidth="7" />
            <motion.circle
              cx="60" cy="60" r={R}
              fill="none"
              stroke={mode.color}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - progress)}
              transform="rotate(-90 60 60)"
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
              {mins}:{secs}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-light)' }}>{mode.label}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {running && (
            <motion.p
              key={msgIdx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs mt-1"
              style={{ color: 'var(--text-light)' }}
            >
              {msgs[msgIdx]}
            </motion.p>
          )}
        </AnimatePresence>

        {remaining === 0 && (
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-sm font-bold mt-1"
            style={{ color: mode.color }}
          >
            {modeIdx === 0 ? '🎉 完成一個番茄！' : '✨ 休息完畢！'}
          </motion.p>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={() => setRunning(r => !r)}
          className="flex-1 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: mode.color }}
        >
          {running ? '⏸ 暫停' : remaining === mode.duration ? '▶ 開始' : '▶ 繼續'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={reset}
          className="px-3 py-2 rounded-xl text-sm"
          style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text-mid)' }}
        >
          ↺
        </motion.button>
      </div>
    </div>
  )
}
