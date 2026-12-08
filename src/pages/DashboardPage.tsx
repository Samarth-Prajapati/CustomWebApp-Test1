import { useEffect, type ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  fetchSummary,
  fetchWeeklyOrders,
  fetchTopMeals,
  fetchRecentOrders,
} from '@/features/dashboard/dashboardSlice'
import StatCard from '@/components/StatCard'
import WeeklyChart from '@/components/WeeklyChart'
import TopMeals from '@/components/TopMeals'
import OrdersTable from '@/components/OrdersTable'

function ShoppingBagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  )
}

function DollarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      className="bg-white rounded-xl p-6"
      style={{ boxShadow: '0 1px 3px rgba(15,23,42,0.08)' }}
    >
      <h2 className="font-semibold mb-4" style={{ fontSize: 15, color: '#0F172A' }}>
        {title}
      </h2>
      {children}
    </div>
  )
}

export default function DashboardPage() {
  const dispatch = useAppDispatch()
  const {
    summary,
    summaryLoading,
    weeklyOrders,
    weeklyLoading,
    weeklyError,
    topMeals,
    topMealsLoading,
    topMealsError,
    recentOrders,
    recentLoading,
    recentError,
  } = useAppSelector(state => state.dashboard)

  useEffect(() => {
    dispatch(fetchSummary())
    dispatch(fetchWeeklyOrders())
    dispatch(fetchTopMeals())
    dispatch(fetchRecentOrders())
  }, [dispatch])

  const fmtNum = (n: number) => n.toLocaleString()
  const fmtRev = (n: number) =>
    n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n.toFixed(2)}`

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Orders Today"
          value={summary ? fmtNum(summary.ordersToday) : '—'}
          change={summary?.ordersTodayChangePct ?? 0}
          changeLabel="vs yesterday"
          icon={<ShoppingBagIcon />}
          iconBg="#EEF2FF"
          loading={summaryLoading}
        />
        <StatCard
          label="Revenue"
          value={summary ? fmtRev(summary.revenue) : '—'}
          change={summary?.revenueChangePct ?? 0}
          changeLabel="vs last week"
          icon={<DollarIcon />}
          iconBg="#DCFCE7"
          loading={summaryLoading}
        />
        <StatCard
          label="Active Subscribers"
          value={summary ? fmtNum(summary.activeSubscribers) : '—'}
          change={0}
          subLabel={summary ? `+${summary.newSubscribersThisWeek} this week` : undefined}
          icon={<UsersIcon />}
          iconBg="#FEF3C7"
          loading={summaryLoading}
        />
        <StatCard
          label="Delivery Issues"
          value={summary ? fmtNum(summary.deliveryIssues) : '—'}
          change={summary?.deliveryIssuesChange ?? 0}
          changeLabel="vs yesterday"
          icon={<AlertIcon />}
          iconBg="#FEE2E2"
          loading={summaryLoading}
        />
      </div>

      {/* Chart + Top Meals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card title="Weekly Orders">
            <WeeklyChart
              data={weeklyOrders}
              loading={weeklyLoading}
              error={weeklyError}
              onRetry={() => dispatch(fetchWeeklyOrders())}
            />
          </Card>
        </div>
        <div>
          <Card title="Top Meal Plans">
            <TopMeals
              data={topMeals}
              loading={topMealsLoading}
              error={topMealsError}
              onRetry={() => dispatch(fetchTopMeals())}
            />
          </Card>
        </div>
      </div>

      {/* Recent Orders */}
      <Card title="Recent Orders">
        <OrdersTable
          items={recentOrders}
          loading={recentLoading}
          error={recentError}
          onRetry={() => dispatch(fetchRecentOrders())}
          compact
        />
      </Card>
    </div>
  )
}
