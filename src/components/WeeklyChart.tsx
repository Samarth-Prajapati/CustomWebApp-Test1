import { useState } from 'react'
import type { WeeklyOrdersDay } from '@/lib/types'

interface Props {
  data: WeeklyOrdersDay[]
  loading?: boolean
  error?: string | null
  onRetry?: () => void
}

const W = 560
const H = 220
const PAD = { top: 24, right: 16, bottom: 36, left: 36 }
const CHART_W = W - PAD.left - PAD.right
const CHART_H = H - PAD.top - PAD.bottom

export default function WeeklyChart({ data, loading = false, error = null, onRetry }: Props) {
  const [hovered, setHovered] = useState<number | null>(null)

  if (loading) {
    return (
      <div className="w-full" style={{ height: 220 }}>
        <div className="skeleton w-full h-full rounded-lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-2" style={{ height: 220 }}>
        <p className="text-sm" style={{ color: '#64748B' }}>{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-xs font-medium px-3 py-1.5 rounded-lg"
            style={{ background: '#EEF2FF', color: '#4338CA' }}
          >
            Retry
          </button>
        )}
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center" style={{ height: 220, color: '#94A3B8', fontSize: 13 }}>
        No data available
      </div>
    )
  }

  const maxVal = Math.max(...data.map(d => d.orders), 1)
  const barCount = data.length
  const barSpacing = CHART_W / barCount
  const barWidth = Math.min(barSpacing * 0.52, 50)

  const yLevels = [0, 0.25, 0.5, 0.75, 1].map(pct => ({
    pct,
    y: PAD.top + CHART_H * (1 - pct),
    label: Math.round(pct * maxVal),
  }))

  return (
    <div className="w-full" style={{ userSelect: 'none' }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ height: 220, display: 'block' }}>
        {/* Grid lines */}
        {yLevels.map(({ pct, y, label }) => (
          <g key={pct}>
            <line
              x1={PAD.left}
              y1={y}
              x2={W - PAD.right}
              y2={y}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#94A3B8">
              {label}
            </text>
          </g>
        ))}

        {/* Bars */}
        {data.map((d, i) => {
          const rawH = (d.orders / maxVal) * CHART_H
          const barH = d.orders === 0 ? 0 : Math.max(rawH, 4)
          const x = PAD.left + i * barSpacing + (barSpacing - barWidth) / 2
          const y = PAD.top + CHART_H - barH
          const isActive = hovered === i

          return (
            <g
              key={d.day}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              {/* Hover area */}
              <rect
                x={PAD.left + i * barSpacing}
                y={PAD.top}
                width={barSpacing}
                height={CHART_H}
                fill="transparent"
              />
              {/* Bar */}
              {barH > 0 && (
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barH}
                  fill={isActive ? '#6366F1' : '#4338CA'}
                  rx={4}
                  style={{ transition: 'fill 0.1s' }}
                />
              )}
              {/* Day label */}
              <text
                x={PAD.left + i * barSpacing + barSpacing / 2}
                y={PAD.top + CHART_H + 18}
                textAnchor="middle"
                fontSize={11}
                fill={isActive ? '#4338CA' : '#94A3B8'}
                fontWeight={isActive ? '600' : '400'}
              >
                {d.day}
              </text>
              {/* Tooltip */}
              {isActive && barH > 0 && (
                <g>
                  <rect
                    x={x + barWidth / 2 - 32}
                    y={y - 32}
                    width={64}
                    height={24}
                    rx={6}
                    fill="#0F172A"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={y - 16}
                    textAnchor="middle"
                    fontSize={11}
                    fill="white"
                    fontWeight={500}
                  >
                    {d.orders} orders
                  </text>
                </g>
              )}
              {isActive && barH === 0 && (
                <g>
                  <rect
                    x={x + barWidth / 2 - 24}
                    y={PAD.top + CHART_H / 2 - 14}
                    width={48}
                    height={24}
                    rx={6}
                    fill="#0F172A"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={PAD.top + CHART_H / 2 - 1}
                    textAnchor="middle"
                    fontSize={11}
                    fill="white"
                  >
                    0
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
