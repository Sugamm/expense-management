import ExpenseForm from '../components/ExpenseForm'
import ExpenseTable from '../components/ExpenseTable'
import { useCreateExpense, useExpenses, useCategoryNameMap } from '../lib/query'
import Alert from '../components/Alert'
import { useState } from 'react'

export default function Expenses() {
  const [page, setPage] = useState(1)
  const limit = 10
  const { data = [] } = useExpenses(page, limit) as any
  const create = useCreateExpense()
  const categoryNameById = useCategoryNameMap()
  const items: any[] = Array.isArray(data?.items) ? data.items : data
  const total = (data as any)?.total || items.length

  return (
    <div className="container py-6">
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2>Expenses</h2>
        </div>
        {create.isError && <div className="mb-3"><Alert type="error">{(create.error as any)?.message || 'Failed to add expense'}</Alert></div>}
        {create.isSuccess && <div className="mb-3"><Alert type="success">Expense added</Alert></div>}
        <div className="mb-4">
          <ExpenseForm onSubmit={(d) => create.mutate(d)} />
        </div>
        <ExpenseTable items={items} categoryNameById={categoryNameById} />
        <div className="flex items-center justify-end gap-2 mt-3">
          <button className="btn" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
          <div className="text-sm">Page {page}</div>
          <button className="btn" disabled={items.length < limit || page * limit >= total} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      </div>
    </div>
  )
}
