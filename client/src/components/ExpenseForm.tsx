import { useForm } from 'react-hook-form'
import { useCategories } from '../lib/query'
import { format } from 'date-fns'

export default function ExpenseForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const today = format(new Date(), 'yyyy-MM-dd')
  const defaults = { amount: undefined as any, categoryId: '', date: today, note: '' }
  const { data: categories = [] } = useCategories()
  const { register, handleSubmit, reset } = useForm({ defaultValues: defaults })
  return (
    <form onSubmit={handleSubmit((d) => { onSubmit(d); reset(defaults) })} className="flex flex-wrap gap-3">
      <div className="field">
        <label className="label" htmlFor="amount">Amount</label>
        <input id="amount" type="number" step="0.01" min="0.01" placeholder="0.00" {...register('amount', { required: true, valueAsNumber: true, min: 0.01 })} className="input w-28" aria-label="Amount" />
      </div>
      <div className="field">
        <label className="label" htmlFor="categoryId">Category</label>
        <select id="categoryId" {...register('categoryId', { required: true })} className="input w-48" aria-label="Category">
          <option value="">Select category</option>
          {categories.map((c: any) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label className="label" htmlFor="date">Date</label>
        <input id="date" type="date" {...register('date', { required: true })} className="input w-44" aria-label="Date" />
      </div>
      <div className="field flex-1 min-w-[12rem]">
        <label className="label" htmlFor="note">Note</label>
        <input id="note" type="text" placeholder="Optional note" {...register('note')} className="input" aria-label="Note" />
      </div>
      <div className="self-end">
        <button type="submit" className="btn btn-primary">Add</button>
      </div>
    </form>
  )
}
