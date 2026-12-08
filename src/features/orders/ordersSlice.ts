import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { OrderRow, OrderStatus, Meal, Customer } from '@/lib/types'
import { getOrders, createOrder, updateOrderStatus, getMeals, getCustomers } from '@/lib/apiClient'

interface OrdersState {
  items: OrderRow[]
  totalCount: number
  page: number
  pageSize: number
  statusFilter: string
  search: string
  loading: boolean
  error: string | null
  meals: Meal[]
  customers: Customer[]
}

const initialState: OrdersState = {
  items: [],
  totalCount: 0,
  page: 1,
  pageSize: 10,
  statusFilter: '',
  search: '',
  loading: false,
  error: null,
  meals: [],
  customers: [],
}

interface LocalState {
  orders: OrdersState
}

export const fetchOrders = createAsyncThunk('orders/fetchOrders', async (_, { getState }) => {
  const { orders } = getState() as LocalState
  return getOrders({
    status: orders.statusFilter,
    search: orders.search,
    page: orders.page,
    pageSize: orders.pageSize,
  })
})

export const submitCreateOrder = createAsyncThunk(
  'orders/createOrder',
  async (payload: { customerId: string; mealId: string }) => createOrder(payload),
)

export const submitUpdateStatus = createAsyncThunk(
  'orders/updateStatus',
  async (payload: { id: string; status: OrderStatus }) =>
    updateOrderStatus(payload.id, payload.status),
)

export const fetchMeals = createAsyncThunk('orders/fetchMeals', async () => getMeals())
export const fetchCustomers = createAsyncThunk('orders/fetchCustomers', async () => getCustomers())

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<string>) {
      state.statusFilter = action.payload
      state.page = 1
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchOrders.pending, state => { state.loading = true; state.error = null })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload.items
        state.totalCount = action.payload.totalCount
        state.page = action.payload.page
        state.pageSize = action.payload.pageSize
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Failed to load orders'
      })
      .addCase(submitUpdateStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex(item => item.id === action.payload.id)
        if (idx !== -1) {
          state.items[idx].status = action.payload.status
        }
      })
      .addCase(fetchMeals.fulfilled, (state, action) => { state.meals = action.payload })
      .addCase(fetchCustomers.fulfilled, (state, action) => { state.customers = action.payload })
  },
})

export const { setStatusFilter, setSearch, setPage } = ordersSlice.actions
export default ordersSlice.reducer
