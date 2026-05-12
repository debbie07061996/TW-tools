import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GREETINGS = {
  morning: ['早安，新的一天開始了 ☀️', '早安，希望今天開會少一點', '早安，記得吃早餐'],
  afternoon: ['午安，下午繼續撐 🌤️', '午安，下班還要幾小時…', '午安，喝杯咖啡提神'],
  evening: ['傍晚了，快撐到下班', '傍晚好，終點在望 🌇', '再一下就自由了'],
  night: ['深夜還在工作？ 🌙', '夜晚好，注意休息', '這麼晚還在？辛苦了'],
}

const TAGLINES = [
  '想離職，但房貸還沒還完',
  '今天又是裝忙的一天',
  '腦袋當機中，請稍候',
  '老闆說：「這個很急」',
  '今日加班機率：看老闆臉色',
  '會議過多，注意生存',
  '薪水是用來治療職場創傷的',
  '裝忙也是一種核心競爭力',
]

function getGreeting() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return GREETINGS.morning
  if (h >= 12 && h < 17) return GREETINGS.afternoon
  if (h >= 17 && h < 20) return GREETINGS.evening
  return GREETINGS.night
}

export default function DeskHeader() {
  const [time, setTime] = useState({ h: '00', m: '00', s: '00' })
  const [dateStr, setDateStr] = useState('')
  const [countdown, setCountdown] = useState({ h: 0, m: 0, s: 0, done: false })
  const [greeting, setGreeting] = useState('')
  const [tagline, setTagline] = useState('')
  const [taglineIdx, setTaglineIdx] = useState(0)

  useEffect(() => {
    const greets = getGreeting()
    setGreeting(greets[Math.floor(Math.random() * greets.length)])
    setTaglineIdx(Math.floor(Math.random() * TAGLINES.length))

    const tick = () => {
      const now = new Date()
      const days = ['日', '一', '二', '三', '四', '五', '六']
      setDateStr(`${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}　星期${days[now.getDay()]}`)
      setTime({
        h: String(now.getHours()).padStart(2, '0'),
        m: String(now.getMinutes()).padStart(2, '0'),
        s: String(now.getSeconds()).padStart(2, '0'),
      })
      const end = new Date(); end.setHours(18, 0, 0, 0)
      if (now >= end) {
        setCountdown({ h: 0, m: 0, s: 0, done: true })
      } else {
        const d = end - now
        setCountdown({ h: Math.floor(d / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000), done: false })
      }
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTaglineIdx(i => (i + 1) % TAGLINES.length), 6000)
    return () => clearInterval(t)
  }, [])

  const fmt = n => String(n).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-3xl overflow-hidden mb-6"
      style={{
        background: 'linear-gradient(135deg, var(--bg-sidebar) 0%, var(--card) 100%)',
        border: '1px solid var(--border)',
        boxShadow: '0 4px 24px var(--shadow)',
      }}
    >
      {/* Decorative desk items */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span className="absolute top-4 right-6 text-4xl opacity-20">🌿</span>
        <span className="absolute bottom-4 right-16 text-3xl opacity-15">☕</span>
        <span className="absolute top-6 right-28 text-2xl opacity-10">📚</span>
        <span className="absolute bottom-6 right-4 text-2xl opacity-10">🕯️</span>
        <span className="absolute top-3 left-1/2 text-xl opacity-8">✏️</span>
      </div>

      <div className="relative px-6 py-6">
        {/* Date + greeting row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-light)' }}>{dateStr}</p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-mid)' }}>{greeting}</p>
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={taglineIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-xs px-3 py-1.5 rounded-full"
              style={{ background: 'var(--warm-light)', color: 'var(--warm)' }}
            >
              {TAGLINES[taglineIdx]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Clock */}
        <div className="flex items-end gap-4">
          <div className="flex items-center gap-1">
            <span className="text-5xl font-bold tabular-nums tracking-tight" style={{ color: 'var(--text)' }}>
              {time.h}
            </span>
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-4xl font-light mb-1"
              style={{ color: 'var(--text-light)' }}
            >:
            </motion.span>
            <span className="text-5xl font-bold tabular-nums tracking-tight" style={{ color: 'var(--text)' }}>
              {time.m}
            </span>
            <span className="text-2xl font-light mb-1 ml-1" style={{ color: 'var(--text-light)' }}>:{time.s}</span>
          </div>

          {/* Countdown pill */}
          <div className="mb-1 px-4 py-2 rounded-2xl" style={{ background: 'var(--green-light)', border: '1px solid rgba(125,155,122,0.2)' }}>
            <p className="text-xs mb-0.5" style={{ color: 'var(--green)' }}>距離下班</p>
            {countdown.done
              ? <p className="text-sm font-bold" style={{ color: 'var(--green)' }}>🎉 自由了！</p>
              : <p className="text-sm font-bold tabular-nums" style={{ color: 'var(--green)' }}>
                  {fmt(countdown.h)}:{fmt(countdown.m)}:{fmt(countdown.s)}
                </p>
            }
          </div>
        </div>
      </div>
    </motion.div>
  )
}
