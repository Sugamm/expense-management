import { useState } from 'react'
import { useMonthlySummary } from '../lib/query'
import MonthPicker from '../components/MonthPicker'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Link } from 'react-router-dom'

const COLORS = ['#111827', '#4B5563', '#9CA3AF', '#D1D5DB', '#000000']

export default function Dashboard() {
  const [sel, setSel] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() + 1 }
  })
  const { data } = useMonthlySummary(sel.year, sel.month)
  const total = data?.monthlyTotal || 0

  const pieData = (data?.byCategory || []).map((c: any) => ({ name: c.category, value: c.total }))

  const today = new Date()
  const isCurrentMonth = today.getFullYear() === sel.year && today.getMonth() + 1 === sel.month
  const daysInMonth = new Date(sel.year, sel.month, 0).getDate()
  const daysElapsed = isCurrentMonth ? today.getDate() : daysInMonth
  const daysLeft = daysInMonth - daysElapsed
  const avgDaily = daysElapsed > 0 ? total / daysElapsed : 0
  const topCategory = (data?.byCategory || [])[0]

  return (
    <div className="container py-6">
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Dashboard</h2>
          <MonthPicker value={sel} onChange={setSel} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="card">
            <div className="text-sm text-neutral-600">Monthly Total</div>
            <div className="text-2xl font-semibold">{total.toFixed(2)}</div>
          </div>
          <div className="card md:col-span-2">
            <div className="text-sm mb-2">Spend by Category</div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                    {pieData.map((_: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="card">
            <h3 className="mb-2">Insights</h3>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>Avg daily spend: {avgDaily.toFixed(2)} ({daysLeft} days left)</li>
              {topCategory && (
                <li>Top category: {topCategory.category} ({topCategory.total.toFixed(2)})</li>
              )}
              <li>Categories used: {(data?.byCategory || []).length}</li>
              <li>Tip: Keep remaining daily spend ≤ {(daysLeft > 0 ? (total / daysElapsed).toFixed(2) : '0.00')} to stay on pace.</li>
            </ul>
          </div>
          <div className="card">
            <h3 className="mb-2">Quick actions</h3>
            <div className="flex flex-wrap gap-2">
              <Link to="/expenses" className="btn">Review expenses</Link>
              <Link to="/categories" className="btn">View categories</Link>
              <button className="btn" type="button" onClick={() => alert('Budgets coming soon')}>Set budget</button>
              <button className="btn" type="button" onClick={() => alert('Connect Gmail coming soon')}>Connect Gmail</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
