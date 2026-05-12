import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PLACEHOLDERS = [
  '今天要做什麼？',
  '加入一個任務...',
  '別忘了喝水 💧',
  '寫下今天的目標',
]

export default function TodoWidget() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [ph] = useState(() => PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('desk-todos')
      if (saved) setTodos(JSON.parse(saved))
    } catch {}
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem('desk-todos', JSON.stringify(todos))
  }, [todos, loaded])

  const add = () => {
    const text = input.trim()
    if (!text) return
    setTodos(t => [...t, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggle = (id) => setTodos(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x))
  const remove = (id) => setTodos(t => t.filter(x => x.id !== id))

  const done = todos.filter(t => t.done).length
  const total = todos.length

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
          <span className="text-base">📝</span>
          <h3 className="text-sm font-bold" style={{ color: 'var(--text)' }}>今日清單</h3>
        </div>
        {total > 0 && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--green-light)', color: 'var(--green)' }}>
            {done}/{total} 完成
          </span>
        )}
      </div>

      {/* Progress bar */}
      {total > 0 && (
        <div className="h-1.5 rounded-full mb-4 overflow-hidden" style={{ background: 'var(--green-light)' }}>
          <motion.div
            animate={{ width: `${total ? (done / total) * 100 : 0}%` }}
            transition={{ duration: 0.4 }}
            className="h-full rounded-full"
            style={{ background: 'var(--green)' }}
          />
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 mb-3">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder={ph}
          className="flex-1 text-sm px-3 py-2 rounded-xl border"
          style={{
            background: 'var(--bg)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={add}
          disabled={!input.trim()}
          className="px-3 py-2 rounded-xl text-white text-sm font-medium"
          style={{ background: input.trim() ? 'var(--green)' : 'var(--border)' }}
        >
          ＋
        </motion.button>
      </div>

      {/* List */}
      <div className="space-y-1.5 max-h-52 overflow-y-auto">
        <AnimatePresence>
          {todos.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-center py-4"
              style={{ color: 'var(--text-light)' }}
            >
              清單是空的，今天輕鬆嗎？☁️
            </motion.p>
          )}
          {todos.map(todo => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12, height: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 group px-2 py-1.5 rounded-xl"
              style={{ background: todo.done ? 'var(--green-light)' : 'var(--bg)' }}
            >
              <button
                onClick={() => toggle(todo.id)}
                className="w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all"
                style={{
                  borderColor: todo.done ? 'var(--green)' : 'var(--border)',
                  background: todo.done ? 'var(--green)' : 'transparent',
                }}
              >
                {todo.done && <span className="text-white text-xs">✓</span>}
              </button>
              <span
                className="flex-1 text-sm"
                style={{
                  color: todo.done ? 'var(--text-light)' : 'var(--text)',
                  textDecoration: todo.done ? 'line-through' : 'none',
                }}
              >
                {todo.text}
              </span>
              <button
                onClick={() => remove(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-xs px-1.5 py-0.5 rounded transition-opacity"
                style={{ color: 'var(--text-light)' }}
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {done === total && total > 0 && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-center mt-3"
          style={{ color: 'var(--green)' }}
        >
          🎉 全部完成！今天表現很棒
        </motion.p>
      )}
    </div>
  )
}
