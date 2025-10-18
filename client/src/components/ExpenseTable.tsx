export default function ExpenseTable({ items, categoryNameById }: { items: any[]; categoryNameById?: Record<string, string> }) {
  return (
    <div className="overflow-x-auto border border-neutral-800 rounded-xl">
      <table className="table">
        <thead>
          <tr>
            <th className="text-left">Date</th>
            <th className="text-left">Category</th>
            <th className="text-left">Amount</th>
            <th className="text-left">Note</th>
          </tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e._id}>
              <td>{new Date(e.date).toLocaleDateString()}</td>
              <td>{categoryNameById?.[e.categoryId] ?? e.categoryId}</td>
              <td>{e.amount.toFixed(2)}</td>
              <td>{e.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
