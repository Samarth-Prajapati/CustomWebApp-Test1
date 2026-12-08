import { type ReactNode } from 'react'

interface Props {
  label: string
  value: string
  change: number
  changeLabel?: string
  subLabel?: string
  icon: ReactNode
  iconBg: string
  loading?: boolean
}

function ArrowUp() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  )
}

function ArrowDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}

export default function StatCard({ label, value, change, changeLabel, subLabel, icon, iconBg, loading = false }: Props) {
  if (loading) {
    return (
      <div
        className="rounded-xl p-5 bg-white"
        style={{ boxShadow: '0 1px 3px rgba(15,23,42,0.08)' }}
      >
        <div className="skeleton h-3 w-24 mb-3" />
        <div className="skeleton h-7 w-16 mb-2" />
        <div className="skeleton h-3 w-20" />
      </div>
    )
  }

  const positive = change >= 0
  const absChange = Math.abs(change)

  return (
    <div
      className="rounded-xl p-5 bg-white flex items-start justify-between gap-3"
      style={{ boxShadow: '0 1px 3px rgba(15,23,42,0.08)' }}
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium mb-1" style={{ color: '#64748B' }}>
          {label}
        </p>
        <p className="font-semibold leading-tight mb-1.5" style={{ fontSize: 24, color: '#0F172A' }}>
          {value}
        </p>
        {subLabel && (
          <p className="text-xs" style={{ color: '#64748B' }}>{subLabel}</p>
        )}
        <div className="flex items-center gap-1 mt-1">
          <span
            className="inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full"
            style={
              positive
                ? { background: '#DCFCE7', color: '#16A34A' }
                : { background: '#FEE2E2', color: '#DC2626' }
            }
          >
            {positive ? <ArrowUp /> : <ArrowDown />}
            {absChange}%
          </span>
          {changeLabel && (
            <span className="text-xs" style={{ color: '#94A3B8' }}>{changeLabel}</span>
          )}
        </div>
      </div>
      <div
        className="rounded-xl flex items-center justify-center shrink-0"
        style={{ width: 44, height: 44, background: iconBg }}
      >
        {icon}
      </div>
    </div>
  )
}
