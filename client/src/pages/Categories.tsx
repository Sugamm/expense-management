import { useCategories, useExpenses } from '../lib/query'

export default function Categories() {
  const { data: categories = [] } = useCategories()
  const { data: expenses = [] } = useExpenses()

  const totals: Record<string, number> = {}
  for (const e of expenses) {
    totals[e.categoryId] = (totals[e.categoryId] || 0) + e.amount
  }

  return (
    <div className="container py-6">
      <div className="card">
        <h2 className="mb-4">By Category</h2>
        <div className="overflow-x-auto border border-neutral-200 rounded-xl">
          <table className="table">
            <thead>
              <tr>
                <th className="text-left">Category</th>
                <th className="text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c: any) => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{(totals[c._id] || 0).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
