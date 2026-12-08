export type OrderStatus = 'Delivered' | 'Preparing' | 'On the way' | 'Delayed'

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  joinedAt: string
}

export interface Meal {
  id: string
  name: string
  description: string
  price: number
  category: string
  isActive: boolean
}

export interface Order {
  id: string
  customerId: string
  mealId: string
  total: number
  status: OrderStatus
  createdAt: string
}

export interface OrderRow {
  id: string
  customerName: string
  planName: string
  total: number
  status: OrderStatus
  createdAt: string
}

export interface DashboardSummary {
  ordersToday: number
  ordersTodayChangePct: number
  revenue: number
  revenueChangePct: number
  activeSubscribers: number
  newSubscribersThisWeek: number
  deliveryIssues: number
  deliveryIssuesChange: number
}

export interface WeeklyOrdersDay {
  day: string
  orders: number
}

export interface TopMeal {
  mealId: string
  name: string
  orders: number
  sharePct: number
}

export interface OrdersResponse {
  items: OrderRow[]
  page: number
  pageSize: number
  totalCount: number
}

export interface OrdersParams {
  status?: string
  search?: string
  page?: number
  pageSize?: number
}

export interface CreateOrderPayload {
  customerId: string
  mealId: string
}
