import { useEffect, useRef } from 'react'

export default function MonthPicker({ value, onChange }: { value: { year: number, month: number }, onChange: (v: { year: number, month: number }) => void }) {
  const months = [
    'Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'
  ]

  const containerRef = useRef<HTMLDivElement | null>(null)
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const el = btnRefs.current[value.month - 1]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [value.month])

  return (
    <div className="flex items-center gap-3">
      <input type="number" value={value.year} onChange={(e) => onChange({ ...value, year: Number(e.target.value) })} className="input w-28" />
      <div ref={containerRef} className="flex items-center gap-2 overflow-x-auto max-w-[420px] px-1">
        {months.map((label, i) => {
          const m = i + 1
          const active = value.month === m
          return (
            <button
              key={m}
              ref={(node) => (btnRefs.current[i] = node)}
              type="button"
              onClick={() => onChange({ ...value, month: m })}
              className={`px-3 py-1 rounded-md border whitespace-nowrap ${active ? 'bg-black text-white border-black' : 'border-neutral-300 hover:bg-neutral-100'}`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
