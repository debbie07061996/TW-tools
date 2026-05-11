import { useState, useEffect, useCallback } from 'react'

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const DIGITS = '0123456789'
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?'

export default function PasswordGen() {
  const [length, setLength] = useState(16)
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useDigits, setUseDigits] = useState(true)
  const [useSpecial, setUseSpecial] = useState(false)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = useCallback(() => {
    let charset = ''
    const required = []
    if (useUpper) { charset += UPPER; required.push(UPPER[Math.floor(Math.random() * UPPER.length)]) }
    if (useLower) { charset += LOWER; required.push(LOWER[Math.floor(Math.random() * LOWER.length)]) }
    if (useDigits) { charset += DIGITS; required.push(DIGITS[Math.floor(Math.random() * DIGITS.length)]) }
    if (useSpecial) { charset += SPECIAL; required.push(SPECIAL[Math.floor(Math.random() * SPECIAL.length)]) }
    if (!charset) { setPassword('請至少選擇一種字元類型'); return }

    const remaining = length - required.length
    const arr = [...required]
    for (let i = 0; i < remaining; i++) {
      arr.push(charset[Math.floor(Math.random() * charset.length)])
    }
    // shuffle
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]]
    }
    setPassword(arr.join(''))
  }, [length, useUpper, useLower, useDigits, useSpecial])

  useEffect(() => { generate() }, [generate])

  const copy = () => {
    if (!password) return
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div id="password-gen" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">密碼產生器</h2>
      <p className="text-gray-500 text-sm mb-4">產生安全的隨機密碼</p>

      <div className="mb-4">
        <label className="text-xs text-gray-500 font-medium mb-2 block">密碼長度：{length} 字元</label>
        <input
          type="range"
          min={8}
          max={32}
          value={length}
          onChange={e => setLength(parseInt(e.target.value))}
          className="w-full accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>8</span><span>32</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        {[
          { label: '大寫英文 A-Z', val: useUpper, set: setUseUpper },
          { label: '小寫英文 a-z', val: useLower, set: setUseLower },
          { label: '數字 0-9', val: useDigits, set: setUseDigits },
          { label: '特殊符號 !@#...', val: useSpecial, set: setUseSpecial },
        ].map(item => (
          <label key={item.label} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={item.val}
              onChange={e => item.set(e.target.checked)}
              className="accent-indigo-600 w-4 h-4"
            />
            {item.label}
          </label>
        ))}
      </div>

      <div className="bg-gray-900 rounded-lg p-4 font-mono text-green-400 text-lg break-all mb-3 min-h-[56px]">
        {password}
      </div>

      <div className="flex gap-2">
        <button
          onClick={generate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          重新產生
        </button>
        <button
          onClick={copy}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${copied ? 'bg-green-600 text-white' : 'border border-gray-300 hover:bg-gray-50 text-gray-700'}`}
        >
          {copied ? '已複製！' : '複製密碼'}
        </button>
      </div>
    </div>
  )
}
