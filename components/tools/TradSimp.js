import { useState } from 'react'
import { Converter } from 'opencc-js'

export default function TradSimp() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const convert = (direction) => {
    if (!input.trim()) { setOutput(''); return }
    try {
      if (direction === 'tw2cn') {
        const converter = Converter({ from: 'tw', to: 'cn' })
        setOutput(converter(input))
      } else {
        const converter = Converter({ from: 'cn', to: 'tw' })
        setOutput(converter(input))
      }
    } catch (e) {
      setOutput('轉換失敗：' + e.message)
    }
  }

  return (
    <div id="trad-simp" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">繁體 ↔ 簡體轉換</h2>
      <p className="text-gray-500 text-sm mb-4">繁體中文與簡體中文互相轉換（使用 OpenCC）</p>
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="輸入要轉換的中文文字..."
        rows={4}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-3 resize-none"
      />
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => convert('tw2cn')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          繁體 → 簡體
        </button>
        <button
          onClick={() => convert('cn2tw')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          簡體 → 繁體
        </button>
        <button
          onClick={() => { setInput(''); setOutput('') }}
          className="border border-gray-300 hover:bg-gray-50 text-gray-600 rounded-lg px-4 py-2 text-sm font-medium transition-colors ml-auto"
        >
          清除
        </button>
      </div>
      {output && (
        <div>
          <label className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1 block">結果</label>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <p className="text-gray-800 text-sm whitespace-pre-wrap">{output}</p>
          </div>
        </div>
      )}
    </div>
  )
}
