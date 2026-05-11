import { useState } from 'react'

function UnitGroup({ title, leftLabel, rightLabel, leftToRight, rightToLeft }) {
  const [left, setLeft] = useState('')
  const [right, setRight] = useState('')

  const handleLeft = (val) => {
    setLeft(val)
    if (val === '' || isNaN(parseFloat(val))) { setRight(''); return }
    const r = leftToRight(parseFloat(val))
    setRight(isFinite(r) ? parseFloat(r.toFixed(6)).toString() : '')
  }

  const handleRight = (val) => {
    setRight(val)
    if (val === '' || isNaN(parseFloat(val))) { setLeft(''); return }
    const l = rightToLeft(parseFloat(val))
    setLeft(isFinite(l) ? parseFloat(l.toFixed(6)).toString() : '')
  }

  return (
    <div className="mb-5">
      <p className="text-sm font-semibold text-indigo-800 mb-2">{title}</p>
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="text-xs text-gray-400 mb-1 block">{leftLabel}</label>
          <input
            type="number"
            value={left}
            onChange={e => handleLeft(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <span className="text-gray-400 mt-4">⇄</span>
        <div className="flex-1">
          <label className="text-xs text-gray-400 mb-1 block">{rightLabel}</label>
          <input
            type="number"
            value={right}
            onChange={e => handleRight(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>
    </div>
  )
}

export default function UnitConverter() {
  return (
    <div id="unit-converter" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">單位換算</h2>
      <p className="text-gray-500 text-sm mb-4">坪↔平方公尺、攝氏↔華氏、公斤↔磅即時換算</p>
      <UnitGroup
        title="面積"
        leftLabel="坪（坪）"
        rightLabel="平方公尺（m²）"
        leftToRight={v => v * 3.30579}
        rightToLeft={v => v / 3.30579}
      />
      <UnitGroup
        title="溫度"
        leftLabel="攝氏（°C）"
        rightLabel="華氏（°F）"
        leftToRight={v => v * 9 / 5 + 32}
        rightToLeft={v => (v - 32) * 5 / 9}
      />
      <UnitGroup
        title="重量"
        leftLabel="公斤（kg）"
        rightLabel="磅（lbs）"
        leftToRight={v => v * 2.20462}
        rightToLeft={v => v / 2.20462}
      />
    </div>
  )
}
