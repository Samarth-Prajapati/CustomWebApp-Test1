import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setSearch, setStatusFilter, setPage } from '@/features/orders/ordersSlice'

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'Delivered', label: 'Delivered' },
  { value: 'Preparing', label: 'Preparing' },
  { value: 'On the way', label: 'On the way' },
  { value: 'Delayed', label: 'Delayed' },
]

interface Props {
  onNewOrder: () => void
}

export default function OrderControls({ onNewOrder }: Props) {
  const dispatch = useAppDispatch()
  const { search, statusFilter, page, pageSize, totalCount, loading } = useAppSelector(
    state => state.orders,
  )

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalCount)

  return (
    <div className="space-y-3">
      {/* Search + filter row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1" style={{ minWidth: 200 }}>
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by order, customer, plan…"
            value={search}
            onChange={e => dispatch(setSearch(e.target.value))}
            className="w-full text-sm rounded-lg pl-9 pr-3 py-2 outline-none"
            style={{
              border: '1px solid #E2E8F0',
              color: '#0F172A',
              background: '#fff',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = '#4338CA'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(67,56,202,0.08)' }}
            onBlur={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = '' }}
          />
        </div>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={e => dispatch(setStatusFilter(e.target.value))}
          className="text-sm rounded-lg px-3 py-2 outline-none"
          style={{ border: '1px solid #E2E8F0', color: '#0F172A', background: '#fff' }}
        >
          {STATUS_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        {/* New Order button */}
        <button
          onClick={onNewOrder}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
          style={{ background: '#4338CA' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#3730A3' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#4338CA' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Order
        </button>
      </div>

      {/* Pagination row */}
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: '#64748B' }}>
          {totalCount === 0 ? 'No results' : `${start}–${end} of ${totalCount} orders`}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => dispatch(setPage(page - 1))}
            disabled={page <= 1 || loading}
            className="px-3 py-1.5 text-xs font-medium rounded-lg disabled:opacity-40"
            style={{ border: '1px solid #E2E8F0', color: '#64748B', background: '#fff' }}
          >
            Prev
          </button>
          <span className="px-2 text-xs" style={{ color: '#64748B' }}>
            {page} / {totalPages}
          </span>
          <button
            onClick={() => dispatch(setPage(page + 1))}
            disabled={page >= totalPages || loading}
            className="px-3 py-1.5 text-xs font-medium rounded-lg disabled:opacity-40"
            style={{ border: '1px solid #E2E8F0', color: '#64748B', background: '#fff' }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
