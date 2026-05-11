import { useState } from 'react'

function fullToHalf(str) {
  return str.replace(/[！-～]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
    .replace(/　/g, ' ')
}

function halfToFull(str) {
  return str.replace(/[!-~]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0xFEE0))
    .replace(/ /g, '　')
}

export default function FullHalfWidth() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  return (
    <div id="full-half" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">全形 ↔ 半形轉換</h2>
      <p className="text-gray-500 text-sm mb-4">全形英數符號與半形互相轉換</p>
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="輸入要轉換的文字..."
        rows={4}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-3 resize-none"
      />
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setOutput(fullToHalf(input))}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          全形 → 半形
        </button>
        <button
          onClick={() => setOutput(halfToFull(input))}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          半形 → 全形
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
            <p className="text-gray-800 text-sm whitespace-pre-wrap break-all">{output}</p>
          </div>
        </div>
      )}
    </div>
  )
}
