import type { OrderRow, OrderStatus } from '@/lib/types'

interface Props {
  items: OrderRow[]
  loading: boolean
  error: string | null
  onRetry: () => void
  compact?: boolean
}

const STATUS_STYLE: Record<OrderStatus, { bg: string; color: string }> = {
  Delivered: { bg: '#DCFCE7', color: '#16A34A' },
  Preparing: { bg: '#FEF3C7', color: '#D97706' },
  'On the way': { bg: '#DBEAFE', color: '#2563EB' },
  Delayed: { bg: '#FEE2E2', color: '#DC2626' },
}

function SkeletonRow() {
  return (
    <tr>
      {[60, 130, 110, 60, 80, 70].map((w, i) => (
        <td key={i} className="px-4 py-3">
          <div className="skeleton h-3.5 rounded" style={{ width: w }} />
        </td>
      ))}
    </tr>
  )
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function OrdersTable({ items, loading, error, onRetry, compact = false }: Props) {
  if (error) {
    return (
      <div
        className="flex items-center justify-between px-4 py-3 rounded-lg text-sm"
        style={{ background: '#FEF2F2', color: '#DC2626' }}
      >
        <span>{error}</span>
        <button
          onClick={onRetry}
          className="font-medium underline underline-offset-2 ml-4"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
            {['Order', 'Customer', 'Plan', 'Total', 'Status', 'Date'].map(h => (
              <th
                key={h}
                className="px-4 pb-3 text-left font-medium"
                style={{ color: '#64748B', fontSize: 12 }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: compact ? 5 : 8 }, (_, i) => <SkeletonRow key={i} />)
            : items.length === 0
              ? (
                <tr>
                  <td colSpan={6} className="text-center py-12" style={{ color: '#94A3B8' }}>
                    No orders found
                  </td>
                </tr>
              )
              : items.map(order => {
                const style = STATUS_STYLE[order.status]
                return (
                  <tr
                    key={order.id}
                    style={{ borderBottom: '1px solid #F1F5F9' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLTableRowElement).style.background = '#FAFAFA' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLTableRowElement).style.background = '' }}
                  >
                    <td className="px-4 py-3 font-medium" style={{ color: '#4338CA' }}>
                      {order.id}
                    </td>
                    <td className="px-4 py-3" style={{ color: '#0F172A' }}>
                      {order.customerName}
                    </td>
                    <td className="px-4 py-3" style={{ color: '#64748B' }}>
                      {order.planName}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: '#0F172A' }}>
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: style.bg, color: style.color }}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3" style={{ color: '#64748B' }}>
                      {formatDate(order.createdAt)}
                    </td>
                  </tr>
                )
              })
          }
        </tbody>
      </table>
    </div>
  )
}
