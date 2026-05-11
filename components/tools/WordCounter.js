import { useState } from 'react'

function countStats(text) {
  if (!text) return { total: 0, noSpace: 0, punct: 0, paragraphs: 0, words: 0 }
  const total = text.length
  const noSpace = text.replace(/\s/g, '').length
  const punct = (text.match(/[，。！？；：、「」『』【】〔〕《》〈〉.,!?;:()\[\]{}"'…—–\-_~@#$%^&*+=|\\/<>]/g) || []).length
  const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  return { total, noSpace, punct, paragraphs, words }
}

export default function WordCounter() {
  const [text, setText] = useState('')
  const stats = countStats(text)

  return (
    <div id="word-counter" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">字數統計</h2>
      <p className="text-gray-500 text-sm mb-4">即時統計字數、段落、標點等資訊</p>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="在此輸入或貼上文字..."
        rows={5}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4 resize-none"
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: '總字數', value: stats.total },
          { label: '不含空格', value: stats.noSpace },
          { label: '標點符號', value: stats.punct },
          { label: '段落數', value: stats.paragraphs },
        ].map(item => (
          <div key={item.label} className="bg-indigo-50 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-indigo-700">{item.value}</div>
            <div className="text-xs text-gray-500 mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
