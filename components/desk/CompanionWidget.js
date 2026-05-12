import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CHARS = {
  cat:      { emoji: '🐱', name: '貓貓', color: '#E8C4A0', msgs: ['喵...繼續加油', '今天也辛苦了', '要不要休息一下？', '我陪你一起摸魚', '你是最棒的！喵'] },
  dog:      { emoji: '🐶', name: '柴柴', color: '#DDBF96', msgs: ['汪！加油！', '你最棒了！', '要休息嗎？', '一起努力！汪', '今天一定可以的！'] },
  rabbit:   { emoji: '🐰', name: '兔兔', color: '#F0D4D4', msgs: ['要休息了嗎？', '你好厲害喔～', '今天也撐過去了', '要喝水嗎？', '我在這裡陪你'] },
  capybara: { emoji: '🦦', name: '水豚', color: '#C4D8A8', msgs: ['慢慢來就好', '一切都會沒事的', '悠哉悠哉～', '別太勉強自己', '今天天氣不錯呢'] },
  penguin:  { emoji: '🐧', name: '企鵝', color: '#A8C4D8', msgs: ['冷靜，沒什麼大不了', '一步一步來', '你已經很好了', '要吃魚嗎？', '加油～！'] },
}

const MOODS = ['😊', '😴', '😸', '🤔', '✨']

export default function CompanionWidget() {
  const [type, setType] = useState('cat')
  const [mood, setMood] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)
  const [showBubble, setShowBubble] = useState(true)
  const [petted, setPetted] = useState(false)

  const char = CHARS[type]

  useEffect(() => {
    const saved = localStorage.getItem('companion')
    if (saved && CHARS[saved]) setType(saved)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setShowBubble(false)
      setTimeout(() => {
        setMsgIdx(i => (i + 1) % char.msgs.length)
        setMood(m => (m + 1) % MOODS.length)
        setShowBubble(true)
      }, 400)
    }, 7000)
    return () => clearInterval(t)
  }, [char.msgs.length])

  const changeChar = (k) => {
    setType(k)
    setMsgIdx(0)
    localStorage.setItem('companion', k)
  }

  const pet = () => {
    setPetted(true)
    setTimeout(() => setPetted(false), 1000)
  }

  return (
    <div
      className="rounded-2xl p-5 flex flex-col items-center"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 12px var(--shadow)',
        minHeight: '220px',
      }}
    >
      {/* Character selector */}
      <div className="flex gap-1.5 mb-4 w-full justify-center">
        {Object.entries(CHARS).map(([k, c]) => (
          <button
            key={k}
            onClick={() => changeChar(k)}
            className="text-lg rounded-xl p-1.5 transition-all"
            style={{
              background: type === k ? 'var(--green-light)' : 'transparent',
              border: `1.5px solid ${type === k ? 'var(--green)' : 'transparent'}`,
              transform: type === k ? 'scale(1.1)' : 'scale(1)',
            }}
            title={c.name}
          >
            {c.emoji}
          </button>
        ))}
      </div>

      {/* Character */}
      <div className="relative flex flex-col items-center flex-1 justify-center">
        {/* Speech bubble */}
        <AnimatePresence>
          {showBubble && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.95 }}
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-max max-w-[160px] text-center"
              style={{ zIndex: 1 }}
            >
              <div
                className="px-3 py-1.5 rounded-2xl rounded-bl-sm text-xs font-medium"
                style={{
                  background: char.color,
                  color: 'var(--text)',
                  boxShadow: '0 2px 8px var(--shadow)',
                }}
              >
                {char.msgs[msgIdx]}
              </div>
              <div className="w-2 h-2 mx-auto mt-0.5" style={{
                background: char.color,
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                marginLeft: '10px',
              }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Emoji character */}
        <motion.button
          onClick={pet}
          animate={petted
            ? { scale: [1, 1.3, 0.9, 1.1, 1], rotate: [0, -10, 10, -5, 0] }
            : {}
          }
          className="companion-float cursor-pointer select-none mt-10"
          style={{ fontSize: '72px', lineHeight: 1 }}
          title={`點我摸 ${char.name}`}
        >
          {petted ? '😍' : MOODS[mood] === '😊' ? char.emoji : char.emoji}
        </motion.button>

        <p className="text-xs mt-2" style={{ color: 'var(--text-light)' }}>
          {char.name}　{petted ? '好開心！' : '點我互動'}
        </p>
      </div>
    </div>
  )
}
