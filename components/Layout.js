import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './Sidebar'

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Sticky header */}
      <header
        className="sticky top-0 z-50"
        style={{
          background: 'rgba(250, 247, 242, 0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.4 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-black"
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

          {/* Right area */}
          <div className="flex items-center gap-3">
            <span
              className="hidden md:block text-xs px-3 py-1 rounded-full"
              style={{ background: 'var(--green-light)', color: 'var(--green)' }}
            >
              🌿 14 個工具
            </span>
            {/* Mobile menu toggle */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-xl"
              style={{
                background: 'var(--bg-sidebar)',
                border: '1px solid var(--border)',
                color: 'var(--text-mid)',
              }}
            >
              {mobileOpen ? '✕' : '🛠'}
              <span>{mobileOpen ? '關閉' : '工具'}</span>
            </motion.button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
              style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-sidebar)' }}
            >
              <div className="px-4 py-3 max-h-80 overflow-y-auto">
                <Sidebar mobile />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page layout */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
        {/* Desktop sidebar */}
        <div className="hidden md:block shrink-0">
          <div className="sticky top-24">
            <Sidebar />
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  )
}
