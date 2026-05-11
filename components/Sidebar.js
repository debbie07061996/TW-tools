const categories = [
  { id: 'text', label: '📝 文字處理', tools: [
    { id: 'chinese-number', label: '中文數字大寫' },
    { id: 'full-half', label: '全形 ↔ 半形' },
    { id: 'trad-simp', label: '繁體 ↔ 簡體' },
    { id: 'word-counter', label: '字數統計' },
  ]},
  { id: 'datetime', label: '📅 日期時間', tools: [
    { id: 'date-converter', label: '民國 ↔ 西元' },
    { id: 'workday-calc', label: '工作天計算' },
  ]},
  { id: 'finance', label: '💰 財務計算', tools: [
    { id: 'tax-calc', label: '含稅／未稅換算' },
    { id: 'exchange-rate', label: '匯率換算' },
  ]},
  { id: 'lookup', label: '📍 查詢工具', tools: [
    { id: 'postal-code', label: '郵遞區號查詢' },
    { id: 'english-address', label: '英文地址格式化' },
    { id: 'unit-converter', label: '單位換算' },
  ]},
  { id: 'utils', label: '🔧 實用工具', tools: [
    { id: 'password-gen', label: '密碼產生器' },
    { id: 'qrcode-gen', label: 'QR Code 產生器' },
  ]},
]

export { categories }

export default function Sidebar({ active }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="w-64 shrink-0">
      <div className="sticky top-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-2">工具清單</p>
          {categories.map(cat => (
            <div key={cat.id} className="mb-3">
              <p className="text-xs font-semibold text-gray-500 px-2 py-1">{cat.label}</p>
              {cat.tools.map(tool => (
                <button
                  key={tool.id}
                  onClick={() => scrollTo(tool.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors hover:bg-indigo-50 hover:text-indigo-700 ${active === tool.id ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600'}`}
                >
                  {tool.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
