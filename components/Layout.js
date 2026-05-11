import { useState } from 'react'
import Sidebar, { categories } from './Sidebar'

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollTo = (id) => {
    setMobileOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇹🇼</span>
            <div>
              <h1 className="text-lg font-bold text-indigo-900 leading-tight">台灣上班族工具箱</h1>
              <p className="text-xs text-gray-400 hidden sm:block">Taiwan Office Worker Toolkit</p>
            </div>
          </div>
          {/* Mobile menu button */}
          <button
            className="md:hidden border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-600"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? '✕ 關閉' : '☰ 工具'}
          </button>
        </div>
        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 max-h-80 overflow-y-auto">
            {categories.map(cat => (
              <div key={cat.id} className="mb-2">
                <p className="text-xs font-semibold text-gray-500 py-1">{cat.label}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map(tool => (
                    <button
                      key={tool.id}
                      onClick={() => scrollTo(tool.id)}
                      className="text-xs bg-indigo-50 text-indigo-700 rounded-lg px-3 py-1.5 hover:bg-indigo-100 transition-colors"
                    >
                      {tool.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        {/* Desktop Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>
        {/* Main content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  )
}
