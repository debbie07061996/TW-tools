import { useState } from 'react'

const chineseToArabic = (str) => {
  const map = { '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, '百': 100 }
  if (/^\d+$/.test(str)) return parseInt(str, 10)
  let result = 0
  let current = 0
  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    const val = map[ch]
    if (val === undefined) continue
    if (val === 10 || val === 100) {
      if (current === 0) current = 1
      result += current * val
      current = 0
    } else {
      current = val
    }
  }
  result += current
  return result || 0
}

function formatChinese(address) {
  let result = address

  // Extract components
  const parts = []

  // 號 (No.)
  result = result.replace(/([零一二三四五六七八九十百\d]+)號之?(\d+)?/g, (m, num, sub) => {
    const n = chineseToArabic(num)
    parts.push(sub ? `No. ${n}-${sub}` : `No. ${n}`)
    return ''
  })

  // 樓 (Fl.)
  result = result.replace(/([零一二三四五六七八九十\d]+)樓/g, (m, num) => {
    parts.push(`Fl. ${chineseToArabic(num)}`)
    return ''
  })

  // 室 (Rm.)
  result = result.replace(/([零一二三四五六七八九十\d]+)室/g, (m, num) => {
    parts.push(`Rm. ${chineseToArabic(num)}`)
    return ''
  })

  // 弄 (Aly.)
  result = result.replace(/([零一二三四五六七八九十\d]+)弄/g, (m, num) => {
    parts.unshift(`Aly. ${chineseToArabic(num)}`)
    return ''
  })

  // 巷 (Ln.)
  result = result.replace(/([零一二三四五六七八九十\d]+)巷/g, (m, num) => {
    parts.unshift(`Ln. ${chineseToArabic(num)}`)
    return ''
  })

  // 段 (Sec.)
  result = result.replace(/([零一二三四五六七八九十\d]+)段/g, (m, num) => {
    parts.unshift(`Sec. ${chineseToArabic(num)}`)
    return ''
  })

  // 路/街 (Rd./St.)
  result = result.replace(/(.+?)(路|街)/g, (m, name, type) => {
    parts.unshift(`${name} ${type === '路' ? 'Rd.' : 'St.'}`)
    return ''
  })

  // 區/鎮/鄉 (Dist./Township/Township)
  const distMatch = result.match(/(.+?)(區|鎮|鄉)/)
  let distStr = ''
  if (distMatch) {
    const [, name, type] = distMatch
    const typeMap = { '區': 'Dist.', '鎮': 'Township', '鄉': 'Township' }
    distStr = `${name} ${typeMap[type]}`
    result = result.replace(distMatch[0], '')
  }

  // 市/縣 (City/County)
  const cityMatch = result.match(/(.+?)(市|縣)/)
  let cityStr = ''
  if (cityMatch) {
    const [, name, type] = cityMatch
    cityStr = `${name} ${type === '市' ? 'City' : 'County'}`
    result = result.replace(cityMatch[0], '')
  }

  const streetParts = parts.join(', ')
  const locationParts = [distStr, cityStr].filter(Boolean).join(', ')

  return [streetParts, locationParts, 'Taiwan'].filter(Boolean).join(', ')
}

export default function EnglishAddress() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')

  const convert = () => {
    if (!input.trim()) { setOutput(''); return }
    setOutput(formatChinese(input.trim()))
  }

  return (
    <div id="english-address" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">英文地址格式化</h2>
      <p className="text-gray-500 text-sm mb-4">將中文地址轉換為英文格式</p>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && convert()}
        placeholder="例如：台北市中山區中山北路一段1號3樓"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-3"
      />
      <button
        onClick={convert}
        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors mb-3"
      >
        轉換
      </button>
      {output && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
          <p className="text-indigo-800 font-medium">{output}</p>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-2">提示：支援縣市、區鄉鎮、路街段巷弄號樓室格式</p>
    </div>
  )
}
