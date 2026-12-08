import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { fetchOrders, fetchMeals, fetchCustomers } from '@/features/orders/ordersSlice'
import OrdersTable from '@/components/OrdersTable'
import OrderControls from '@/components/OrderControls'
import NewOrderModal from '@/components/NewOrderModal'

export default function OrdersPage() {
  const dispatch = useAppDispatch()
  const { items, loading, error, statusFilter, search, page } = useAppSelector(
    state => state.orders,
  )
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchMeals())
    dispatch(fetchCustomers())
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchOrders())
  }, [dispatch, statusFilter, search, page])

  function handleOrderSuccess() {
    dispatch(fetchOrders())
  }

  return (
    <div
      className="bg-white rounded-xl"
      style={{ boxShadow: '0 1px 3px rgba(15,23,42,0.08)' }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4" style={{ borderBottom: '1px solid #F1F5F9' }}>
        <OrderControls onNewOrder={() => setModalOpen(true)} />
      </div>

      {/* Table */}
      <div className="px-2 py-2">
        <OrdersTable
          items={items}
          loading={loading}
          error={error}
          onRetry={() => dispatch(fetchOrders())}
        />
      </div>

      {/* New Order Modal */}
      <NewOrderModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleOrderSuccess}
      />
    </div>
  )
}
