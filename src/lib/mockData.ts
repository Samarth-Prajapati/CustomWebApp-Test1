import type {
  Customer,
  Meal,
  Order,
  OrderRow,
  DashboardSummary,
  WeeklyOrdersDay,
  TopMeal,
  OrdersResponse,
  OrdersParams,
  OrderStatus,
} from './types'

export const customers: Customer[] = [
  { id: 'c1', name: 'Sarah Johnson', email: 'sarah@example.com', phone: '555-0101', address: '12 Oak Ave, Austin TX', joinedAt: '2024-03-15T10:00:00Z' },
  { id: 'c2', name: 'Marcus Williams', email: 'marcus@example.com', phone: '555-0102', address: '45 Pine St, Denver CO', joinedAt: '2024-05-22T10:00:00Z' },
  { id: 'c3', name: 'Elena Rodriguez', email: 'elena@example.com', phone: '555-0103', address: '78 Maple Dr, Portland OR', joinedAt: '2024-07-10T10:00:00Z' },
  { id: 'c4', name: 'James Chen', email: 'james@example.com', phone: '555-0104', address: '23 Cedar Ln, Seattle WA', joinedAt: '2024-09-05T10:00:00Z' },
  { id: 'c5', name: 'Olivia Martin', email: 'olivia@example.com', phone: '555-0105', address: '56 Birch Blvd, Nashville TN', joinedAt: '2026-12-01T10:00:00Z' },
]

export const meals: Meal[] = [
  { id: 'm1', name: 'Weekly Family Box', description: 'Fresh ingredients for 4 family dinners per week', price: 89.99, category: 'Family', isActive: true },
  { id: 'm2', name: 'Vegan Starter', description: 'Plant-based meals for health-conscious eaters', price: 59.99, category: 'Vegan', isActive: true },
  { id: 'm3', name: 'Keto Plan', description: 'Low-carb high-fat meals for keto dieters', price: 74.99, category: 'Keto', isActive: true },
  { id: 'm4', name: 'Protein Pack', description: 'High-protein meals for fitness enthusiasts', price: 69.99, category: 'Fitness', isActive: true },
  { id: 'm5', name: 'Mediterranean Feast', description: 'Fresh Mediterranean-inspired dishes', price: 64.99, category: 'Mediterranean', isActive: true },
  { id: 'm6', name: 'Quick & Easy', description: 'Simple 15-minute recipes for busy nights', price: 49.99, category: 'Quick', isActive: false },
]

function daysAgo(n: number, hour = 12, minute = 0): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

const seedOrders: Order[] = [
  // Today
  { id: '#10482', customerId: 'c1', mealId: 'm1', total: 89.99, status: 'Preparing', createdAt: daysAgo(0, 9, 15) },
  { id: '#10481', customerId: 'c3', mealId: 'm2', total: 59.99, status: 'On the way', createdAt: daysAgo(0, 10, 30) },
  { id: '#10480', customerId: 'c5', mealId: 'm4', total: 69.99, status: 'Preparing', createdAt: daysAgo(0, 11, 45) },
  { id: '#10479', customerId: 'c2', mealId: 'm3', total: 74.99, status: 'Preparing', createdAt: daysAgo(0, 13, 0) },
  { id: '#10478', customerId: 'c4', mealId: 'm5', total: 64.99, status: 'Delayed', createdAt: daysAgo(0, 14, 20) },
  // Day 1
  { id: '#10477', customerId: 'c1', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(1, 9, 0) },
  { id: '#10476', customerId: 'c2', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(1, 10, 30) },
  { id: '#10475', customerId: 'c3', mealId: 'm4', total: 69.99, status: 'On the way', createdAt: daysAgo(1, 12, 15) },
  { id: '#10474', customerId: 'c4', mealId: 'm2', total: 59.99, status: 'Delivered', createdAt: daysAgo(1, 14, 0) },
  { id: '#10473', customerId: 'c5', mealId: 'm5', total: 64.99, status: 'Delayed', createdAt: daysAgo(1, 15, 30) },
  { id: '#10472', customerId: 'c1', mealId: 'm6', total: 49.99, status: 'Delivered', createdAt: daysAgo(1, 16, 45) },
  // Day 2
  { id: '#10471', customerId: 'c3', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(2, 8, 30) },
  { id: '#10470', customerId: 'c5', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(2, 10, 0) },
  { id: '#10469', customerId: 'c2', mealId: 'm4', total: 69.99, status: 'Delivered', createdAt: daysAgo(2, 11, 30) },
  { id: '#10468', customerId: 'c4', mealId: 'm2', total: 59.99, status: 'Delivered', createdAt: daysAgo(2, 13, 15) },
  { id: '#10467', customerId: 'c1', mealId: 'm5', total: 64.99, status: 'Delivered', createdAt: daysAgo(2, 15, 0) },
  { id: '#10466', customerId: 'c3', mealId: 'm6', total: 49.99, status: 'Delayed', createdAt: daysAgo(2, 16, 30) },
  // Day 3
  { id: '#10465', customerId: 'c2', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(3, 9, 0) },
  { id: '#10464', customerId: 'c4', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(3, 10, 30) },
  { id: '#10463', customerId: 'c5', mealId: 'm2', total: 59.99, status: 'Delivered', createdAt: daysAgo(3, 12, 0) },
  { id: '#10462', customerId: 'c1', mealId: 'm4', total: 69.99, status: 'Delivered', createdAt: daysAgo(3, 13, 30) },
  { id: '#10461', customerId: 'c3', mealId: 'm5', total: 64.99, status: 'Delivered', createdAt: daysAgo(3, 15, 0) },
  { id: '#10460', customerId: 'c2', mealId: 'm6', total: 49.99, status: 'Delivered', createdAt: daysAgo(3, 16, 15) },
  // Day 4
  { id: '#10459', customerId: 'c4', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(4, 8, 45) },
  { id: '#10458', customerId: 'c5', mealId: 'm4', total: 69.99, status: 'Delivered', createdAt: daysAgo(4, 10, 15) },
  { id: '#10457', customerId: 'c1', mealId: 'm2', total: 59.99, status: 'Delivered', createdAt: daysAgo(4, 11, 45) },
  { id: '#10456', customerId: 'c3', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(4, 13, 0) },
  { id: '#10455', customerId: 'c2', mealId: 'm5', total: 64.99, status: 'Delivered', createdAt: daysAgo(4, 14, 30) },
  // Day 5
  { id: '#10454', customerId: 'c5', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(5, 9, 30) },
  { id: '#10453', customerId: 'c1', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(5, 11, 0) },
  { id: '#10452', customerId: 'c4', mealId: 'm4', total: 69.99, status: 'Delivered', createdAt: daysAgo(5, 12, 30) },
  { id: '#10451', customerId: 'c3', mealId: 'm2', total: 59.99, status: 'Delayed', createdAt: daysAgo(5, 14, 0) },
  { id: '#10450', customerId: 'c2', mealId: 'm5', total: 64.99, status: 'Delivered', createdAt: daysAgo(5, 15, 30) },
  // Day 6
  { id: '#10449', customerId: 'c4', mealId: 'm2', total: 59.99, status: 'Delivered', createdAt: daysAgo(6, 10, 0) },
  { id: '#10448', customerId: 'c5', mealId: 'm3', total: 74.99, status: 'Delivered', createdAt: daysAgo(6, 11, 30) },
  { id: '#10447', customerId: 'c1', mealId: 'm4', total: 69.99, status: 'Delivered', createdAt: daysAgo(6, 13, 0) },
  { id: '#10446', customerId: 'c2', mealId: 'm1', total: 89.99, status: 'Delivered', createdAt: daysAgo(6, 14, 30) },
  { id: '#10445', customerId: 'c3', mealId: 'm5', total: 64.99, status: 'Delivered', createdAt: daysAgo(6, 16, 0) },
]

let orderStore: Order[] = [...seedOrders]
let nextId = 10483

function customerName(id: string): string {
  return customers.find(c => c.id === id)?.name ?? 'Unknown'
}

function mealName(id: string): string {
  return meals.find(m => m.id === id)?.name ?? 'Unknown'
}

function toRow(o: Order): OrderRow {
  return {
    id: o.id,
    customerName: customerName(o.customerId),
    planName: mealName(o.mealId),
    total: o.total,
    status: o.status,
    createdAt: o.createdAt,
  }
}

export function mockGetOrders(params: OrdersParams): OrdersResponse {
  const { status, search, page = 1, pageSize = 10 } = params
  let rows = orderStore
    .map(toRow)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  if (status && status !== 'all') {
    rows = rows.filter(o => o.status === status)
  }
  if (search) {
    const q = search.toLowerCase()
    rows = rows.filter(
      o =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.planName.toLowerCase().includes(q),
    )
  }
  const totalCount = rows.length
  const start = (page - 1) * pageSize
  return { items: rows.slice(start, start + pageSize), page, pageSize, totalCount }
}

export function mockCreateOrder(customerId: string, mealId: string): Order {
  const meal = meals.find(m => m.id === mealId)
  if (!meal) throw new Error('Meal not found')
  if (!customers.find(c => c.id === customerId)) throw new Error('Customer not found')
  const order: Order = {
    id: `#${nextId++}`,
    customerId,
    mealId,
    total: meal.price,
    status: 'Preparing',
    createdAt: new Date().toISOString(),
  }
  orderStore = [order, ...orderStore]
  return order
}

export function mockUpdateOrderStatus(id: string, status: OrderStatus): Order {
  const idx = orderStore.findIndex(o => o.id === id)
  if (idx === -1) throw new Error('Order not found')
  orderStore = orderStore.map((o, i) => (i === idx ? { ...o, status } : o))
  return { ...orderStore[idx] }
}

export function mockGetDashboardSummary(): DashboardSummary {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const yesterdayStart = todayStart - 86_400_000

  const todaysOrders = orderStore.filter(o => new Date(o.createdAt).getTime() >= todayStart)
  const yesterdaysOrders = orderStore.filter(
    o => {
      const t = new Date(o.createdAt).getTime()
      return t >= yesterdayStart && t < todayStart
    },
  )

  const ordersToday = todaysOrders.length
  const ordersTodayChangePct =
    yesterdaysOrders.length === 0
      ? 100
      : Math.round(((ordersToday - yesterdaysOrders.length) / yesterdaysOrders.length) * 100)

  const revenue = orderStore.reduce((sum, o) => sum + o.total, 0)

  const weekStart = todayStart - 6 * 86_400_000
  const newSubscribersThisWeek = customers.filter(
    c => new Date(c.joinedAt).getTime() >= weekStart,
  ).length

  const deliveryIssues = orderStore.filter(o => o.status === 'Delayed').length

  return {
    ordersToday,
    ordersTodayChangePct,
    revenue,
    revenueChangePct: 12,
    activeSubscribers: customers.length,
    newSubscribersThisWeek,
    deliveryIssues,
    deliveryIssuesChange: -2,
  }
}

export function mockGetWeeklyOrders(): WeeklyOrdersDay[] {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  return Array.from({ length: 7 }, (_, i) => {
    const offset = 6 - i
    const date = new Date()
    date.setDate(date.getDate() - offset)
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
    const end = start + 86_400_000
    const count = orderStore.filter(
      o => { const t = new Date(o.createdAt).getTime(); return t >= start && t < end },
    ).length
    return { day: days[date.getDay()], orders: count }
  })
}

export function mockGetTopMeals(limit = 4): TopMeal[] {
  const counts: Record<string, number> = {}
  orderStore.forEach(o => { counts[o.mealId] = (counts[o.mealId] ?? 0) + 1 })
  const total = orderStore.length || 1
  return meals
    .filter(m => counts[m.id])
    .map(m => ({
      mealId: m.id,
      name: m.name,
      orders: counts[m.id] ?? 0,
      sharePct: Math.round(((counts[m.id] ?? 0) / total) * 100),
    }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, limit)
}
