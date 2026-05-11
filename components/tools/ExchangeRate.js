import { useState, useEffect } from 'react'

const CURRENCIES = ['TWD', 'USD', 'JPY', 'EUR', 'KRW', 'HKD', 'CNY']
const LABELS = { TWD: '台幣', USD: '美元', JPY: '日圓', EUR: '歐元', KRW: '韓元', HKD: '港幣', CNY: '人民幣' }

export default function ExchangeRate() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState('')
  const [amount, setAmount] = useState('1000')
  const [from, setFrom] = useState('TWD')
  const [to, setTo] = useState('JPY')

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/TWD')
      .then(r => r.json())
      .then(data => {
        if (data.result === 'success') {
          setRates(data.rates)
          setLastUpdated(new Date(data.time_last_update_utc).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' }))
        } else {
          setError('無法取得匯率資料')
        }
      })
      .catch(() => setError('連線失敗，請稍後再試'))
      .finally(() => setLoading(false))
  }, [])

  const convert = () => {
    if (!rates || !amount) return null
    const a = parseFloat(amount)
    if (isNaN(a)) return null
    // rates are based on TWD=1, so TWD->X: a * rates[X] / rates[TWD]
    // rates[TWD]=1 since base is TWD
    const inTWD = a / rates[from]  // convert `from` to TWD
    const result = inTWD * rates[to]
    return result
  }

  const result = convert()

  const swap = () => { setFrom(to); setTo(from) }

  return (
    <div id="exchange-rate" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">匯率換算</h2>
      <p className="text-gray-500 text-sm mb-4">即時匯率查詢（資料來源：open.er-api.com）</p>
      {loading && <p className="text-indigo-500 text-sm">載入匯率中...</p>}
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {rates && (
        <>
          <div className="flex flex-wrap gap-2 mb-4 items-end">
            <div>
              <label className="text-xs text-gray-500 font-medium mb-1 block">金額</label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-32 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 font-medium mb-1 block">從</label>
              <select
                value={from}
                onChange={e => setFrom(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {CURRENCIES.map(c => (
                  <option key={c} value={c}>{c} {LABELS[c]}</option>
                ))}
              </select>
            </div>
            <button
              onClick={swap}
              className="border border-gray-300 hover:bg-gray-50 text-gray-600 rounded-lg px-3 py-2 text-sm transition-colors"
              title="交換貨幣"
            >
              ⇄
            </button>
            <div>
              <label className="text-xs text-gray-500 font-medium mb-1 block">到</label>
              <select
                value={to}
                onChange={e => setTo(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {CURRENCIES.map(c => (
                  <option key={c} value={c}>{c} {LABELS[c]}</option>
                ))}
              </select>
            </div>
          </div>
          {result !== null && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-3">
              <p className="text-gray-500 text-sm">{amount} {from} ({LABELS[from]}) =</p>
              <p className="text-2xl font-bold text-indigo-700 mt-1">
                {result.toLocaleString('zh-TW', { maximumFractionDigits: 4 })} {to}
              </p>
              <p className="text-xs text-gray-400 mt-1">{LABELS[to]}</p>
            </div>
          )}
          <p className="text-xs text-gray-400">最後更新：{lastUpdated}</p>
        </>
      )}
    </div>
  )
}
