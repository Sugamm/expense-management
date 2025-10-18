export default function Alert({ type = 'info', children }: { type?: 'success' | 'error' | 'info'; children: React.ReactNode }) {
  const base = 'rounded-md px-3 py-2 text-sm';
  const styles = type === 'success'
    ? 'bg-green-50 text-green-800 border border-green-200'
    : type === 'error'
    ? 'bg-red-50 text-red-800 border border-red-200'
    : 'bg-neutral-50 text-neutral-800 border border-neutral-200';
  return <div className={`${base} ${styles}`}>{children}</div>
}
