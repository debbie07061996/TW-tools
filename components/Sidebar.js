import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = [
  {
    id: 'survival',
    icon: '😮‍💨',
    label: '生存工具',
    tools: [
      { id: 'mofish-timer', label: '摸魚計時器', icon: '🐟' },
    ],
  },
  {
    id: 'text',
    icon: '📝',
    label: '文字工具',
    tools: [
      { id: 'chinese-number', label: '中文數字大寫', icon: '一' },
      { id: 'full-half', label: '全形 ↔ 半形', icon: 'Ａ' },
      { id: 'trad-simp', label: '繁體 ↔ 簡體', icon: '繁' },
      { id: 'word-counter', label: '字數統計', icon: '#' },
    ],
  },
  {
    id: 'datetime',
    icon: '📅',
    label: '日期時間',
    tools: [
      { id: 'date-converter', label: '民國 ↔ 西元', icon: '📆' },
      { id: 'workday-calc', label: '工作天計算', icon: '🗓️' },
    ],
  },
  {
    id: 'finance',
    icon: '💰',
    label: '財務計算',
    tools: [
      { id: 'tax-calc', label: '含稅／未稅換算', icon: '💹' },
      { id: 'exchange-rate', label: '匯率換算', icon: '💱' },
    ],
  },
  {
    id: 'lookup',
    icon: '🔍',
    label: '查詢工具',
    tools: [
      { id: 'postal-code', label: '郵遞區號查詢', icon: '📮' },
      { id: 'english-address', label: '英文地址格式化', icon: '🏠' },
      { id: 'unit-converter', label: '單位換算', icon: '⚖️' },
    ],
  },
  {
    id: 'utils',
    icon: '🔧',
    label: '實用工具',
    tools: [
      { id: 'password-gen', label: '密碼產生器', icon: '🔐' },
      { id: 'qrcode-gen', label: 'QR Code', icon: '◻' },
    ],
  },
  {
    id: 'coming',
    icon: '🤖',
    label: 'AI 工具',
    disabled: true,
    tools: [
      { label: 'AI 會議摘要', icon: '🎙️', disabled: true },
      { label: 'Email 快速回覆', icon: '📧', disabled: true },
      { label: '老闆語錄翻譯', icon: '🤐', disabled: true },
      { label: '情緒急救包', icon: '🆘', disabled: true },
    ],
  },
]

export { CATEGORIES as categories }

export default function Sidebar({ mobile = false }) {
  const [collapsed, setCollapsed] = useState({ coming: true })

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggle = (id) => setCollapsed(c => ({ ...c, [id]: !c[id] }))

  return (
    <div
      style={{
        background: mobile ? 'transparent' : 'var(--bg-sidebar)',
        border: mobile ? 'none' : '1px solid var(--border)',
        borderRadius: mobile ? 0 : '18px',
        overflow: 'hidden',
        width: mobile ? '100%' : '224px',
      }}
    >
      {/* Header */}
      {!mobile && (
        <div className="px-4 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs text-white font-bold"
              style={{ background: 'var(--green)' }}
            >
              社
            </div>
            <div>
              <p className="text-xs font-bold" style={{ color: 'var(--text)' }}>工具抽屜</p>
              <p className="text-xs" style={{ color: 'var(--text-light)' }}>找工具快速通道</p>
            </div>
          </div>
        </div>
      )}

      {/* Categories */}
      <div
        className="py-2"
        style={{ maxHeight: mobile ? 'none' : 'calc(100vh - 180px)', overflowY: 'auto' }}
      >
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="mb-0.5">
            {/* Category header */}
            <button
              onClick={() => toggle(cat.id)}
              className="w-full flex items-center justify-between px-4 py-2 rounded-lg mx-1"
              style={{
                width: 'calc(100% - 8px)',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{cat.icon}</span>
                <span
                  className="text-xs font-bold"
                  style={{ color: cat.disabled ? 'var(--text-light)' : 'var(--text-mid)' }}
                >
                  {cat.label}
                  {cat.disabled && (
                    <span
                      className="ml-2 px-1.5 py-0.5 rounded-full"
                      style={{ background: 'var(--border)', color: 'var(--text-light)', fontSize: '9px' }}
                    >
                      即將推出
                    </span>
                  )}
                </span>
              </div>
              <motion.span
                animate={{ rotate: collapsed[cat.id] ? -90 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-xs"
                style={{ color: 'var(--text-light)' }}
              >
                ▾
              </motion.span>
            </button>

            {/* Tools list */}
            <AnimatePresence initial={false}>
              {!collapsed[cat.id] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  {cat.tools.map(tool => (
                    <motion.button
                      key={tool.label}
                      whileHover={!tool.disabled ? { x: 4 } : {}}
                      onClick={() => !tool.disabled && tool.id && scrollTo(tool.id)}
                      className="w-full flex items-center gap-2 px-5 py-1.5 text-left"
                      style={{ cursor: tool.disabled ? 'default' : 'pointer' }}
                    >
                      <span
                        className="text-xs w-4 text-center shrink-0"
                        style={{ color: 'var(--text-light)' }}
                      >
                        {tool.icon}
                      </span>
                      <span
                        className="text-xs flex-1"
                        style={{ color: tool.disabled ? 'var(--text-light)' : 'var(--text-mid)' }}
                      >
                        {tool.label}
                      </span>
                      {tool.disabled && (
                        <span
                          className="shrink-0"
                          style={{ fontSize: '8px', color: 'var(--text-light)' }}
                        >
                          soon
                        </span>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}
