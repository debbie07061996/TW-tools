import { useState } from 'react'

const digits = ['零', '壹', '貳', '參', '肆', '伍', '陸', '柒', '捌', '玖']
const units = ['', '拾', '佰', '仟']
const bigUnits = ['', '萬', '億', '兆']

function toChineseSection(n) {
  if (n === 0) return ''
  let result = ''
  let zeroFlag = false
  const arr = String(n).split('').map(Number)
  const len = arr.length
  for (let i = 0; i < len; i++) {
    const d = arr[i]
    const unitIdx = len - 1 - i
    if (d === 0) {
      zeroFlag = true
    } else {
      if (zeroFlag) result += '零'
      result += digits[d] + units[unitIdx]
      zeroFlag = false
    }
  }
  return result
}

function numberToChineseMoney(input) {
  const num = parseFloat(input)
  if (isNaN(num) || num < 0) return '請輸入有效的正數'
  if (num === 0) return '零元整'
  if (num > 999999999999) return '數字過大，請輸入小於一兆的數字'

  const fixed = num.toFixed(2)
  const [intPart, decPart] = fixed.split('.')

  const intNum = parseInt(intPart, 10)
  const jiao = parseInt(decPart[0], 10)
  const fen = parseInt(decPart[1], 10)

  let result = ''

  if (intNum > 0) {
    const intStr = String(intNum)
    const groups = []
    let temp = intStr
    while (temp.length > 0) {
      groups.unshift(temp.slice(-4))
      temp = temp.slice(0, -4)
    }

    for (let i = 0; i < groups.length; i++) {
      const groupVal = parseInt(groups[i], 10)
      const bigUnitIdx = groups.length - 1 - i
      if (groupVal === 0) {
        if (result && !result.endsWith('零')) result += '零'
      } else {
        const section = toChineseSection(groupVal)
        // add 零 if previous group ended without and this group < 1000
        if (result && groupVal < 1000) {
          if (!result.endsWith('零')) result += '零'
        }
        result += section + bigUnits[bigUnitIdx]
      }
    }
    result += '元'
  }

  if (jiao === 0 && fen === 0) {
    result += '整'
  } else if (jiao === 0) {
    result += '零' + digits[fen] + '分'
  } else if (fen === 0) {
    result += digits[jiao] + '角整'
  } else {
    result += digits[jiao] + '角' + digits[fen] + '分'
  }

  return result
}

export default function ChineseNumber() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState('')

  const convert = () => {
    if (!input.trim()) { setResult(''); return }
    setResult(numberToChineseMoney(input))
  }

  return (
    <div id="chinese-number" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">中文數字大寫轉換</h2>
      <p className="text-gray-500 text-sm mb-4">將阿拉伯數字轉換為中文財務大寫（支援小數點）</p>
      <div className="flex gap-2 mb-4">
        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && convert()}
          placeholder="例如：12300.50"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={convert}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          轉換
        </button>
      </div>
      {result && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
          <p className="text-indigo-800 font-medium text-base tracking-wide">{result}</p>
        </div>
      )}
    </div>
  )
}
