import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const QUOTES = [
  { text: "腦袋當機中，請稍候重啟", emoji: "🧠" },
  { text: "今天適合裝忙，明天也是", emoji: "💻" },
  { text: "會議過多，注意生存", emoji: "📋" },
  { text: "老闆說這很急，但急的是他", emoji: "🔥" },
  { text: "努力不一定成功，但不努力很舒服", emoji: "🛋️" },
  { text: "今日份裝認真已達標", emoji: "✅" },
  { text: "薪水是用來治療職場創傷的", emoji: "💸" },
  { text: "今天也是假裝沒問題的一天", emoji: "😊" },
  { text: "下班後才是真正的人生", emoji: "🌙" },
  { text: "存在即上班，上班即存在", emoji: "🤔" },
  { text: "今天的我也是硬撐過來的", emoji: "🏆" },
  { text: "裝忙也是一種技能，我很專業", emoji: "🎭" },
]

const FORTUNES = [
  { emoji: "🌿", title: "今日宜", content: "發呆、喝水、假裝在看重要資料", level: "大吉" },
  { emoji: "☕", title: "今日建議", content: "多喝咖啡，少開會，保平安", level: "中吉" },
  { emoji: "📋", title: "今日注意", content: "會議發言需謹慎，裝沒聽到最安全", level: "小吉" },
  { emoji: "💸", title: "財運提示", content: "財運普通，但下班運極佳", level: "吉" },
  { emoji: "🌙", title: "今日運勢", content: "宜準時下班，忌加班，忌回老闆 LINE", level: "大吉" },
  { emoji: "🍀", title: "幸運提示", content: "今日避開主動攬責，可平安度日", level: "中吉" },
  { emoji: "🎯", title: "職場指引", content: "今日適合做表面功夫，結果比努力重要", level: "吉" },
]

const MOODS = [
  "🟢 維持基本生存中",
  "🟡 需要補充咖啡因",
  "🟠 進入省電模式",
  "🔴 系統即將過熱",
  "⚪ 靈魂出竅中",
  "🔵 假裝專注當中",
]

export default function HeroDesk() {
  const [fortune, setFortune] = useState(FORTUNES[0])
  const [resignDays, setResignDays] = useState(387)
  const [mood, setMood] = useState(MOODS[0])
  const [countdown, setCountdown] = useState({ h: 0, m: 0, s: 0, done: false })
  const [dateStr, setDateStr] = useState('')
  const [quoteIdx, setQuoteIdx] = useState(0)

  useEffect(() => {
    setFortune(FORTUNES[Math.floor(Math.random() * FORTUNES.length)])
    setResignDays(Math.floor(Math.random() * 600) + 87)
    setMood(MOODS[Math.floor(Math.random() * MOODS.length)])
  }, [])

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const days = ['日', '一', '二', '三', '四', '五', '六']
      setDateStr(`${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日　星期${days[now.getDay()]}`)
      const end = new Date()
      end.setHours(18, 0, 0, 0)
      if (now >= end) {
        setCountdown({ h: 0, m: 0, s: 0, done: true })
      } else {
        const diff = end - now
        setCountdown({
          h: Math.floor(diff / 3600000),
          m: Math.floor((diff % 3600000) / 60000),
          s: Math.floor((diff % 60000) / 1000),
          done: false,
        })
      }
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setQuoteIdx(i => (i + 1) % QUOTES.length)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const q = QUOTES[quoteIdx]
  const fmt = n => String(n).padStart(2, '0')

  return (
    <div className="mb-8">
      {/* Top date bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-5 px-1"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🌿</span>
          <span className="text-sm font-medium" style={{ color: 'var(--text-mid)' }}>
            {dateStr}
          </span>
        </div>
        <span className="text-xs px-3 py-1 rounded-full"
          style={{ background: 'var(--green-light)', color: 'var(--green)' }}>
          {mood}
        </span>
      </motion.div>

      {/* Three hero cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

        {/* 下班倒數 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(100, 75, 55, 0.12)' }}
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{
            background: 'var(--green-light)',
            border: '1px solid #C8DECC',
            boxShadow: '0 2px 12px rgba(100, 75, 55, 0.06)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold" style={{ color: 'var(--green)' }}>
              ⏰ 距離下班
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(125, 155, 122, 0.15)', color: 'var(--green)' }}>
              18:00 準時
            </span>
          </div>

          {countdown.done ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold"
              style={{ color: 'var(--green)' }}
            >
              🎉 自由了！
            </motion.div>
          ) : (
            <div className="flex items-end gap-0.5">
              <span className="text-3xl font-bold tabular-nums" style={{ color: 'var(--green)' }}>
                {fmt(countdown.h)}
              </span>
              <span className="text-xl font-light mb-0.5 mx-0.5" style={{ color: 'var(--green)' }}>:</span>
              <span className="text-3xl font-bold tabular-nums" style={{ color: 'var(--green)' }}>
                {fmt(countdown.m)}
              </span>
              <span className="text-xl font-light mb-0.5 mx-0.5" style={{ color: 'var(--green)' }}>:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={countdown.s}
                  initial={{ opacity: 0.4, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl font-bold tabular-nums"
                  style={{ color: 'var(--green)' }}
                >
                  {fmt(countdown.s)}
                </motion.span>
              </AnimatePresence>
            </div>
          )}
          <p className="text-xs mt-2" style={{ color: 'var(--text-light)' }}>
            再撐一下，快了
          </p>
        </motion.div>

        {/* 今日運勢 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(100, 75, 55, 0.12)' }}
          className="rounded-2xl p-5"
          style={{
            background: 'var(--warm-light)',
            border: '1px solid #EEC9B5',
            boxShadow: '0 2px 12px rgba(100, 75, 55, 0.06)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--warm)' }}>
              {fortune.emoji} 今日社畜運勢
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: 'rgba(196, 122, 90, 0.15)', color: 'var(--warm)' }}>
              {fortune.level}
            </span>
          </div>
          <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text)' }}>
            {fortune.title}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-mid)' }}>
            {fortune.content}
          </p>
        </motion.div>

        {/* 社畜語錄 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(100, 75, 55, 0.12)' }}
          className="rounded-2xl p-5"
          style={{
            background: 'var(--blue-light)',
            border: '1px solid #C2CDD5',
            boxShadow: '0 2px 12px rgba(100, 75, 55, 0.06)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold" style={{ color: 'var(--blue)' }}>
              💬 今日語錄
            </span>
            <span className="text-xs" style={{ color: 'var(--text-light)' }}>每 5 秒換一則</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={quoteIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              <div className="text-2xl mb-2">{q.emoji}</div>
              <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--text)' }}>
                「{q.text}」
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl px-4 py-2.5 flex flex-wrap items-center gap-3 text-xs"
        style={{
          background: 'rgba(255,255,255,0.55)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <span style={{ color: 'var(--text-mid)' }}>
          📅 想離職第 <strong style={{ color: 'var(--text)' }}>{resignDays}</strong> 天
        </span>
        <span style={{ color: 'var(--border)' }}>•</span>
        <span style={{ color: 'var(--text-mid)' }}>☕ 今日咖啡建議攝取：2 杯</span>
        <span style={{ color: 'var(--border)' }}>•</span>
        <span style={{ color: 'var(--text-mid)' }}>📱 提醒：下班後不用回 LINE</span>
      </motion.div>
    </div>
  )
}
