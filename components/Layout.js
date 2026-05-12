import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'
import { useTheme } from '../contexts/ThemeContext'

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <header className="sticky top-0 z-50" style={{
        background: 'var(--glass)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
        transition: 'background 0.3s',
      }}>
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.5 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-black shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--green), var(--green-dark))' }}
            >
              社
            </motion.div>
            <div>
              <h1 className="text-sm font-bold leading-tight" style={{ color: 'var(--text)' }}>
                社畜工具包
              </h1>
              <p className="text-xs hidden sm:block" style={{ color: 'var(--text-light)' }}>
                讓今天好過一點點
              </p>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggle}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-base transition-colors"
              style={{
                background: 'var(--bg-sidebar)',
                border: '1px solid var(--border)',
              }}
              title={dark ? '切換日間模式' : '切換夜間模式'}
            >
              {dark ? '☀️' : '🌙'}
            </motion.button>

            {/* Mobile menu */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-xl"
              style={{
                background: 'var(--bg-sidebar)',
                border: '1px solid var(--border)',
                color: 'var(--text-mid)',
              }}
            >
              {mobileOpen ? '✕' : '🛠'} {mobileOpen ? '關閉' : '工具'}
            </motion.button>
          </div>
        </div>

        {/* Mobile sidebar dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden"
              style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-sidebar)' }}
            >
              <div className="px-4 py-3 max-h-72 overflow-y-auto">
                <Sidebar mobile />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page layout */}
      <div className="max-w-6xl mx-auto px-3 py-5 flex gap-5">
        <div className="hidden md:block shrink-0">
          <div className="sticky top-20">
            <Sidebar />
          </div>
        </div>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  )
}
