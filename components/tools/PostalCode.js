import { useState, useEffect } from 'react'

export default function PostalCode() {
  const [data, setData] = useState([])
  const [mode, setMode] = useState('area2code') // area2code | code2area
  const [county, setCounty] = useState('')
  const [district, setDistrict] = useState('')
  const [codeInput, setCodeInput] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    fetch('/postal_codes.json')
      .then(r => r.json())
      .then(d => setData(d))
      .catch(() => {})
  }, [])

  const counties = [...new Set(data.map(d => d.county))]
  const districts = data.filter(d => d.county === county).map(d => d.district)

  const lookupArea = () => {
    if (!county || !district) return
    const found = data.find(d => d.county === county && d.district === district)
    setResult(found ? { type: 'area2code', ...found } : { error: '找不到資料' })
  }

  const lookupCode = () => {
    const found = data.find(d => d.code === codeInput.trim())
    setResult(found ? { type: 'code2area', ...found } : { error: '找不到此郵遞區號' })
  }

  return (
    <div id="postal-code" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">郵遞區號查詢</h2>
      <p className="text-gray-500 text-sm mb-4">台灣郵遞區號雙向查詢</p>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setMode('area2code'); setResult(null) }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'area2code' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          地區 → 郵遞區號
        </button>
        <button
          onClick={() => { setMode('code2area'); setResult(null) }}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${mode === 'code2area' ? 'bg-indigo-600 text-white' : 'border border-gray-300 text-gray-600 hover:bg-gray-50'}`}
        >
          郵遞區號 → 地區
        </button>
      </div>

      {mode === 'area2code' ? (
        <div className="flex flex-wrap gap-2 mb-3">
          <select
            value={county}
            onChange={e => { setCounty(e.target.value); setDistrict(''); setResult(null) }}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">選擇縣市</option>
            {counties.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={district}
            onChange={e => { setDistrict(e.target.value); setResult(null) }}
            disabled={!county}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
          >
            <option value="">選擇鄉鎮市區</option>
            {districts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <button
            onClick={lookupArea}
            disabled={!county || !district}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            查詢
          </button>
        </div>
      ) : (
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={codeInput}
            onChange={e => { setCodeInput(e.target.value); setResult(null) }}
            onKeyDown={e => e.key === 'Enter' && lookupCode()}
            placeholder="輸入 3 位數郵遞區號"
            maxLength={3}
            className="w-40 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={lookupCode}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            查詢
          </button>
        </div>
      )}

      {result && (
        result.error ? (
          <p className="text-red-500 text-sm">{result.error}</p>
        ) : (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            {result.type === 'area2code' ? (
              <>
                <p className="text-gray-500 text-sm">{result.county} {result.district}</p>
                <p className="text-3xl font-bold text-indigo-700 mt-1">{result.code}</p>
              </>
            ) : (
              <>
                <p className="text-gray-500 text-sm">郵遞區號 {result.code}</p>
                <p className="text-2xl font-bold text-indigo-700 mt-1">{result.county} {result.district}</p>
              </>
            )}
          </div>
        )
      )}
    </div>
  )
}
