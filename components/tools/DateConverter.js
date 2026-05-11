import { useState } from 'react'

export default function DateConverter() {
  const [mode, setMode] = useState('roc2ad') // roc2ad | ad2roc
  const [rocYear, setRocYear] = useState('')
  const [rocMonth, setRocMonth] = useState('')
  const [rocDay, setRocDay] = useState('')
  const [adDate, setAdDate] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const convert = () => {
    setError('')
    setResult('')
    if (mode === 'roc2ad') {
      const y = parseInt(rocYear, 10)
      const m = parseInt(rocMonth, 10)
      const d = parseInt(rocDay, 10)
      if (!rocYear || !rocMonth || !rocDay || isNaN(y) || isNaN(m) || isNaN(d)) {
        setError('請填入完整的民國年月日')
        return
      }
      if (y <= 0 || m < 1 || m > 12 || d < 1 || d > 31) {
        setError('日期格式不正確')
        return
      }
      const adYear = y + 1911
      const dateObj = new Date(adYear, m - 1, d)
      if (dateObj.getMonth() !== m - 1 || dateObj.getDate() !== d) {
        setError('日期不存在，請確認')
        return
      }
      setResult(`西元 ${adYear}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`)
    } else {
      if (!adDate) { setError('請選擇西元日期'); return }
      const [y, m, d] = adDate.split('-').map(Number)
      if (y <= 1911) { setError('西元年份必須大於 1911'); return }
      const rocY = y - 1911
      setResult(`民國 ${rocY} 年 ${m} 月 ${d} 日`)
    }
  }

  return (
    <div id="date-converter" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">民國 ↔ 西元換算</h2>
      <p className="text-gray-500 text-sm mb-4">民國年與西元年互相轉換</p>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setMode('roc2ad'); setResult(''); setError('') }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'roc2ad' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          民國 → 西元
        </button>
        <button
          onClick={() => { setMode('ad2roc'); setResult(''); setError('') }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'ad2roc' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          西元 → 民國
        </button>
      </div>

      {mode === 'roc2ad' ? (
        <div className="flex gap-2 mb-3 flex-wrap">
          <div className="flex items-center gap-1">
            <span className="text-sm text-gray-500">民國</span>
            <input
              type="number"
              value={rocYear}
              onChange={e => setRocYear(e.target.value)}
              placeholder="年"
              className="w-20 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span className="text-sm text-gray-500">年</span>
          </div>
          <div className="flex items-center gap-1">
            <input
              type="number"
              value={rocMonth}
              onChange={e => setRocMonth(e.target.value)}
              placeholder="月"
              min="1" max="12"
              className="w-16 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span className="text-sm text-gray-500">月</span>
          </div>
          <div className="flex items-center gap-1">
            <input
              type="number"
              value={rocDay}
              onChange={e => setRocDay(e.target.value)}
              placeholder="日"
              min="1" max="31"
              className="w-16 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <span className="text-sm text-gray-500">日</span>
          </div>
        </div>
      ) : (
        <div className="mb-3">
          <input
            type="date"
            value={adDate}
            onChange={e => setAdDate(e.target.value)}
            min="1912-01-01"
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      )}

      <button
        onClick={convert}
        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors mb-3"
      >
        換算
      </button>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      {result && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
          <p className="text-indigo-800 font-bold text-lg">{result}</p>
        </div>
      )}
    </div>
  )
}
