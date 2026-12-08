import type { TopMeal } from '@/lib/types'

interface Props {
  data: TopMeal[]
  loading?: boolean
  error?: string | null
  onRetry?: () => void
}

export default function TopMeals({ data, loading = false, error = null, onRetry }: Props) {
  if (loading) {
    return (
      <div className="space-y-5">
        {[1, 2, 3, 4].map(i => (
          <div key={i}>
            <div className="skeleton h-3 w-full mb-2 rounded" />
            <div className="skeleton h-2 rounded-full" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-8">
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
      <div className="py-8 text-center text-sm" style={{ color: '#94A3B8' }}>
        No meal data available
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {data.map((meal, i) => {
        const hue = i === 0 ? '#4338CA' : i === 1 ? '#6366F1' : i === 2 ? '#818CF8' : '#A5B4FC'
        return (
          <div key={meal.mealId}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium truncate pr-2" style={{ color: '#0F172A' }}>
                {meal.name}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs" style={{ color: '#64748B' }}>
                  {meal.orders}
                </span>
                <span className="text-xs font-semibold" style={{ color: '#4338CA' }}>
                  {meal.sharePct}%
                </span>
              </div>
            </div>
            <div
              className="h-2 w-full rounded-full overflow-hidden"
              style={{ background: '#EEF2FF' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${meal.sharePct}%`,
                  background: hue,
                  transition: 'width 0.5s ease',
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
