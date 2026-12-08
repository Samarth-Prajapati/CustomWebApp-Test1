import type {
  DashboardSummary,
  WeeklyOrdersDay,
  TopMeal,
  OrdersResponse,
  OrdersParams,
  Order,
  OrderStatus,
  Meal,
  Customer,
  CreateOrderPayload,
} from './types'
import {
  mockGetDashboardSummary,
  mockGetWeeklyOrders,
  mockGetTopMeals,
  mockGetOrders,
  mockCreateOrder,
  mockUpdateOrderStatus,
  meals as mockMeals,
  customers as mockCustomers,
} from './mockData'

const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? ''

function shouldUseMock(): boolean {
  return BASE_URL.trim() === ''
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  const json: unknown = await res.json()
  if (!res.ok) {
    const msg = (json as { error?: { message?: string } })?.error?.message
    throw new Error(msg ?? `HTTP ${res.status}`)
  }
  return json as T
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  if (shouldUseMock()) return mockGetDashboardSummary()
  try {
    return await apiFetch<DashboardSummary>('/api/dashboard/summary')
  } catch {
    return mockGetDashboardSummary()
  }
}

export async function getWeeklyOrders(): Promise<WeeklyOrdersDay[]> {
  if (shouldUseMock()) return mockGetWeeklyOrders()
  try {
    return await apiFetch<WeeklyOrdersDay[]>('/api/dashboard/weekly-orders')
  } catch {
    return mockGetWeeklyOrders()
  }
}

export async function getTopMeals(limit = 4): Promise<TopMeal[]> {
  if (shouldUseMock()) return mockGetTopMeals(limit)
  try {
    return await apiFetch<TopMeal[]>(`/api/dashboard/top-meals?limit=${limit}`)
  } catch {
    return mockGetTopMeals(limit)
  }
}

export async function getOrders(params: OrdersParams): Promise<OrdersResponse> {
  if (shouldUseMock()) return mockGetOrders(params)
  try {
    const qs = new URLSearchParams()
    if (params.status) qs.set('status', params.status)
    if (params.search) qs.set('search', params.search)
    if (params.page != null) qs.set('page', String(params.page))
    if (params.pageSize != null) qs.set('pageSize', String(params.pageSize))
    return await apiFetch<OrdersResponse>(`/api/orders?${qs.toString()}`)
  } catch {
    return mockGetOrders(params)
  }
}

export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  if (shouldUseMock()) return mockCreateOrder(payload.customerId, payload.mealId)
  try {
    return await apiFetch<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  } catch {
    return mockCreateOrder(payload.customerId, payload.mealId)
  }
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  if (shouldUseMock()) return mockUpdateOrderStatus(id, status)
  try {
    return await apiFetch<Order>(`/api/orders/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  } catch {
    return mockUpdateOrderStatus(id, status)
  }
}

export async function getMeals(): Promise<Meal[]> {
  if (shouldUseMock()) return mockMeals
  try {
    return await apiFetch<Meal[]>('/api/meals')
  } catch {
    return mockMeals
  }
}

export async function getCustomers(): Promise<Customer[]> {
  if (shouldUseMock()) return mockCustomers
  try {
    return await apiFetch<Customer[]>('/api/customers')
  } catch {
    return mockCustomers
  }
}
