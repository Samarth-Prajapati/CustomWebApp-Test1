import { useState } from 'react'
import Layout, { type Page } from '@/components/Layout'
import DashboardPage from '@/pages/DashboardPage'
import OrdersPage from '@/pages/OrdersPage'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard')

  return (
    <Layout page={page} onNavigate={setPage}>
      {page === 'dashboard' ? <DashboardPage /> : <OrdersPage />}
    </Layout>
  )
}
