import { useState } from 'react'

function formatNum(n) {
  if (isNaN(n) || !isFinite(n)) return '-'
  return n.toLocaleString('zh-TW', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
}

export default function TaxCalc() {
  const [mode, setMode] = useState('ex2in') // ex2in: 未稅→含稅, in2ex: 含稅→未稅
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('5')

  const r = parseFloat(rate) / 100
  const a = parseFloat(amount)
  let exTax = NaN, inTax = NaN, taxAmt = NaN

  if (!isNaN(a) && !isNaN(r) && r >= 0) {
    if (mode === 'ex2in') {
      exTax = a
      inTax = a * (1 + r)
      taxAmt = a * r
    } else {
      inTax = a
      exTax = a / (1 + r)
      taxAmt = a - exTax
    }
  }

  const hasResult = amount !== '' && !isNaN(a) && !isNaN(r)

  return (
    <div id="tax-calc" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">含稅／未稅換算</h2>
      <p className="text-gray-500 text-sm mb-4">快速計算含稅與未稅金額</p>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode('ex2in')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'ex2in' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          未稅 → 含稅
        </button>
        <button
          onClick={() => setMode('in2ex')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'in2ex' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          含稅 → 未稅
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-xs text-gray-500 font-medium mb-1 block">
            {mode === 'ex2in' ? '未稅金額（元）' : '含稅金額（元）'}
          </label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="輸入金額"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium mb-1 block">稅率（%）</label>
          <input
            type="number"
            value={rate}
            onChange={e => setRate(e.target.value)}
            placeholder="5"
            min="0"
            step="0.1"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>
      {hasResult && (
        <div className="grid grid-cols-3 gap-3">
          <div className={`rounded-xl p-3 text-center ${mode === 'ex2in' ? 'bg-gray-50' : 'bg-indigo-50 ring-2 ring-indigo-200'}`}>
            <div className="text-xs text-gray-500 mb-1">未稅金額</div>
            <div className="text-lg font-bold text-gray-800">{formatNum(exTax)}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-500 mb-1">稅額</div>
            <div className="text-lg font-bold text-gray-600">{formatNum(taxAmt)}</div>
          </div>
          <div className={`rounded-xl p-3 text-center ${mode === 'in2ex' ? 'bg-gray-50' : 'bg-indigo-50 ring-2 ring-indigo-200'}`}>
            <div className="text-xs text-gray-500 mb-1">含稅金額</div>
            <div className="text-lg font-bold text-indigo-700">{formatNum(inTax)}</div>
          </div>
        </div>
      )}
    </div>
  )
}
