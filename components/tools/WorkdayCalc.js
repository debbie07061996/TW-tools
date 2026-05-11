import { useState } from 'react'

function countWorkdays(start, end) {
  if (!start || !end) return null
  const s = new Date(start)
  const e = new Date(end)
  if (s > e) return null

  let workdays = 0
  const totalDays = Math.round((e - s) / 86400000) + 1
  const cur = new Date(s)
  while (cur <= e) {
    const day = cur.getDay()
    if (day !== 0 && day !== 6) workdays++
    cur.setDate(cur.getDate() + 1)
  }
  return { workdays, totalDays }
}

export default function WorkdayCalc() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const result = countWorkdays(startDate, endDate)
  const isError = startDate && endDate && new Date(startDate) > new Date(endDate)

  return (
    <div id="workday-calc" className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-1">工作天計算</h2>
      <p className="text-gray-500 text-sm mb-4">計算兩個日期之間的工作天（排除週六、週日）</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-xs text-gray-500 font-medium mb-1 block">開始日期</label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 font-medium mb-1 block">結束日期</label>
          <input
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>
      {isError && <p className="text-red-500 text-sm mb-2">結束日期必須晚於開始日期</p>}
      {result && !isError && (
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-indigo-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-indigo-700">{result.workdays}</div>
            <div className="text-sm text-gray-500 mt-1">工作天</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold text-gray-700">{result.totalDays}</div>
            <div className="text-sm text-gray-500 mt-1">日曆天</div>
          </div>
        </div>
      )}
    </div>
  )
}
