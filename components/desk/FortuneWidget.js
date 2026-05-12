import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function seededRand(seed, offset = 0) {
  const x = Math.sin(seed + offset) * 10000
  return Math.floor((x - Math.floor(x)) * 100)
}

const TIPS = [
  '今日宜：裝作在認真思考',
  '今日忌：主動攬責任',
  '幸運零食：珍珠奶茶',
  '開運關鍵字：「我再看看」',
  '今日迴避：老闆的眼神',
  '吉時：下午三點偷溜',
  '凶位：老闆的辦公室門口',
]

const ITEMS = [
  { key: 'mofish', label: '摸魚成功率', icon: '🐟', low: '今日風險較高，謹慎行事', high: '今日天時地利，大膽出手' },
  { key: 'boss', label: '老闆雷度', icon: '⚡', low: '平靜如水，今日安全', high: '風暴前兆，保持低調' },
  { key: 'meeting', label: '開會生存率', icon: '📋', low: '今日開會兇多吉少', high: '沉默是金，必能平安' },
]

export default function FortuneWidget() {
  const [values, setValues] = useState({ mofish: 0, boss: 0, meeting: 0 })
  const [tip, setTip] = useState('')
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const today = new Date()
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
    setValues({
      mofish: seededRand(seed, 1),
      boss: seededRand(seed, 2),
      meeting: seededRand(seed, 3),
    })
    setTip(TIPS[seededRand(seed, 4) % TIPS.length])
  }, [])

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
          <span className="text-base">🔮</span>
          <h3 className="text-sm font-bold" style={{ color: 'var(--text)' }}>今日社畜占卜</h3>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--warm-light)', color: 'var(--warm)' }}>
          每日更新
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {ITEMS.map((item, i) => {
          const val = values[item.key]
          const pct = revealed ? val : 0
          const isBoss = item.key === 'boss'
          const good = isBoss ? val < 50 : val >= 50
          return (
            <div key={item.key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs" style={{ color: 'var(--text-mid)' }}>
                  {item.icon} {item.label}
                </span>
                <span className="text-xs font-bold tabular-nums" style={{ color: good ? 'var(--green)' : 'var(--warm)' }}>
                  {revealed ? `${val}%` : '???'}
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--green-light)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: revealed ? `${val}%` : '0%' }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: good ? 'var(--green)' : 'var(--warm)' }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {revealed && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs mb-3 px-3 py-2 rounded-xl"
          style={{ background: 'var(--bg)', color: 'var(--text-mid)' }}
        >
          💡 {tip}
        </motion.p>
      )}

      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={() => setRevealed(r => !r)}
        className="w-full py-2 rounded-xl text-sm font-semibold text-white"
        style={{ background: revealed ? 'var(--text-light)' : 'linear-gradient(135deg, var(--warm), var(--warm-dark))' }}
      >
        {revealed ? '收起占卜結果' : '✨ 查看今日運勢'}
      </motion.button>
    </div>
  )
}
