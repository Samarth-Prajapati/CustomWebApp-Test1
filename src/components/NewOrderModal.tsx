import { type FormEvent, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { submitCreateOrder } from '@/features/orders/ordersSlice'

interface Props {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function NewOrderModal({ open, onClose, onSuccess }: Props) {
  const dispatch = useAppDispatch()
  const { meals, customers } = useAppSelector(state => state.orders)
  const [customerId, setCustomerId] = useState('')
  const [mealId, setMealId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedMeal = meals.find(m => m.id === mealId)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!customerId || !mealId) {
      setError('Please select a customer and a meal plan.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      await dispatch(submitCreateOrder({ customerId, mealId })).unwrap()
      setCustomerId('')
      setMealId('')
      onSuccess()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create order')
    } finally {
      setSubmitting(false)
    }
  }

  function handleClose() {
    if (submitting) return
    setCustomerId('')
    setMealId('')
    setError(null)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(15,23,42,0.4)' }}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        className="relative bg-white w-full max-w-md p-6"
        style={{ borderRadius: 16, boxShadow: '0 20px 60px rgba(15,23,42,0.18)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold" style={{ fontSize: 18, color: '#0F172A' }}>
            New Order
          </h2>
          <button
            onClick={handleClose}
            className="rounded-lg p-1.5 transition-colors"
            style={{ color: '#94A3B8' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#F1F5F9' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Customer */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
              Customer
            </label>
            <select
              value={customerId}
              onChange={e => setCustomerId(e.target.value)}
              required
              className="w-full text-sm px-3 py-2.5 rounded-lg outline-none"
              style={{ border: '1px solid #E2E8F0', color: '#0F172A', background: '#fff' }}
              onFocus={e => { e.currentTarget.style.borderColor = '#4338CA'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(67,56,202,0.08)' }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = '' }}
            >
              <option value="">Select a customer…</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Meal plan */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
              Meal Plan
            </label>
            <select
              value={mealId}
              onChange={e => setMealId(e.target.value)}
              required
              className="w-full text-sm px-3 py-2.5 rounded-lg outline-none"
              style={{ border: '1px solid #E2E8F0', color: '#0F172A', background: '#fff' }}
              onFocus={e => { e.currentTarget.style.borderColor = '#4338CA'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(67,56,202,0.08)' }}
              onBlur={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.boxShadow = '' }}
            >
              <option value="">Select a meal plan…</option>
              {meals.filter(m => m.isActive).map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} — ${m.price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          {/* Total */}
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>
              Total
            </label>
            <div
              className="text-sm px-3 py-2.5 rounded-lg font-medium"
              style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', color: '#0F172A' }}
            >
              {selectedMeal ? `$${selectedMeal.price.toFixed(2)}` : '—'}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="text-sm px-3 py-2.5 rounded-lg" style={{ background: '#FEF2F2', color: '#DC2626' }}>
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="flex-1 text-sm font-medium py-2.5 rounded-lg disabled:opacity-50"
              style={{ border: '1px solid #E2E8F0', color: '#64748B', background: '#fff' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 text-sm font-medium py-2.5 rounded-lg text-white disabled:opacity-60"
              style={{ background: '#4338CA' }}
            >
              {submitting ? 'Creating…' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
