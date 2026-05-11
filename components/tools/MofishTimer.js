import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STATUSES = [
  "🐟 摸魚中，請勿打擾",
  "📰 在讀重要資料（是新聞）",
  "🤔 進行深度思考中",
  "💭 研究競爭對手（逛網拍）",
  "🧘 進行心理健康維護",
  "🔍 調查市場動態（滑 IG）",
  "📊 分析數據（看直播）",
  "💡 靈感收集中（發呆）",
  "🎯 戰略規劃（在想中午吃什麼）",
]

const MILESTONES = [
  { s: 60, msg: "一分鐘了，不錯的開始" },
  { s: 300, msg: "五分鐘！進入狀況了" },
  { s: 900, msg: "十五分鐘！社畜精神" },
  { s: 1800, msg: "半小時！你已是摸魚達人" },
  { s: 3600, msg: "一小時！請問你還好嗎？" },
]

export default function MofishTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [statusIdx, setStatusIdx] = useState(0)
  const timerRef = useRef(null)
  const statusRef = useRef(null)

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
      statusRef.current = setInterval(() =>
        setStatusIdx(i => (i + 1) % STATUSES.length), 4500)
    } else {
      clearInterval(timerRef.current)
      clearInterval(statusRef.current)
    }
    return () => {
      clearInterval(timerRef.current)
      clearInterval(statusRef.current)
    }
  }, [running])

  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  const fmt = n => String(n).padStart(2, '0')

  const milestone = [...MILESTONES].reverse().find(ms => seconds >= ms.s)

  return (
    <div className="space-y-4">
      {/* Timer */}
      <div className="text-center py-3">
        <div
          className="text-5xl font-bold tabular-nums mb-3 tracking-tight"
          style={{ color: 'var(--text)', fontVariantNumeric: 'tabular-nums' }}
        >
          {fmt(h)}:{fmt(m)}:{fmt(s)}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={running ? statusIdx : 'idle'}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="text-sm"
            style={{ color: 'var(--text-mid)' }}
          >
            {running ? STATUSES[statusIdx] : '按下開始，正式進入摸魚模式'}
          </motion.p>
        </AnimatePresence>

        {milestone && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-xs mt-2 px-3 py-1 rounded-full inline-block"
            style={{
              background: 'var(--green-light)',
              color: 'var(--green)',
            }}
          >
            🏅 {milestone.msg}
          </motion.p>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-3 justify-center">
        <motion.button
          whileTap={{ scale: 0.93 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => setRunning(r => !r)}
          className="px-7 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{
            background: running ? 'var(--warm)' : 'var(--green)',
            boxShadow: running
              ? '0 4px 14px rgba(196, 122, 90, 0.35)'
              : '0 4px 14px rgba(125, 155, 122, 0.35)',
          }}
        >
          {running ? '⏸ 暫停裝忙' : '▶ 開始摸魚'}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.93 }}
          onClick={() => { setSeconds(0); setRunning(false) }}
          className="px-4 py-2.5 rounded-xl text-sm font-medium"
          style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            color: 'var(--text-mid)',
          }}
        >
          重置
        </motion.button>
      </div>

      {seconds > 0 && !running && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs p-3 rounded-xl"
          style={{ background: 'var(--bg)', color: 'var(--text-light)' }}
        >
          本次摸魚成績：{h > 0 ? `${h} 小時 ` : ''}{m > 0 ? `${m} 分 ` : ''}{s} 秒
          {seconds >= 1800 ? '　🏆 摸魚達人認證' : ''}
        </motion.div>
      )}
    </div>
  )
}
