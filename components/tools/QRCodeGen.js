import { useState, useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'

export default function QRCodeGen() {
  const [text, setText] = useState('https://example.com')
  const svgRef = useRef(null)

  const download = () => {
    const svgEl = svgRef.current?.querySelector('svg')
    if (!svgEl) return
    const size = 400
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, size, size)

    const svgData = new XMLSerializer().serializeToString(svgEl)
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(svgBlob)
    const img = new Image()
    img.onload = () => {
      ctx.drawImage(img, 0, 0, size, size)
      URL.revokeObjectURL(url)
      const a = document.createElement('a')
      a.href = canvas.toDataURL('image/png')
      a.download = 'qrcode.png'
      a.click()
    }
    img.src = url
  }

  return (
    <div id="qrcode-gen" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">QR Code 產生器</h2>
      <p className="text-gray-500 text-sm mb-4">輸入文字或網址即時產生 QR Code</p>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="輸入文字或網址..."
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4"
      />
      {text.trim() && (
        <div className="flex flex-col items-center gap-4">
          <div ref={svgRef} className="bg-white p-4 border border-gray-200 rounded-xl shadow-sm">
            <QRCodeSVG
              value={text}
              size={200}
              bgColor="#ffffff"
              fgColor="#1E3A8A"
              level="M"
            />
          </div>
          <button
            onClick={download}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
          >
            下載 PNG
          </button>
        </div>
      )}
    </div>
  )
}
