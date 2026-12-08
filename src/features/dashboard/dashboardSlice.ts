import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { DashboardSummary, WeeklyOrdersDay, TopMeal, OrderRow } from '@/lib/types'
import { getDashboardSummary, getWeeklyOrders, getTopMeals, getOrders } from '@/lib/apiClient'

interface DashboardState {
  summary: DashboardSummary | null
  summaryLoading: boolean
  summaryError: string | null
  weeklyOrders: WeeklyOrdersDay[]
  weeklyLoading: boolean
  weeklyError: string | null
  topMeals: TopMeal[]
  topMealsLoading: boolean
  topMealsError: string | null
  recentOrders: OrderRow[]
  recentLoading: boolean
  recentError: string | null
}

const initialState: DashboardState = {
  summary: null,
  summaryLoading: false,
  summaryError: null,
  weeklyOrders: [],
  weeklyLoading: false,
  weeklyError: null,
  topMeals: [],
  topMealsLoading: false,
  topMealsError: null,
  recentOrders: [],
  recentLoading: false,
  recentError: null,
}

export const fetchSummary = createAsyncThunk('dashboard/fetchSummary', async () =>
  getDashboardSummary(),
)

export const fetchWeeklyOrders = createAsyncThunk('dashboard/fetchWeeklyOrders', async () =>
  getWeeklyOrders(),
)

export const fetchTopMeals = createAsyncThunk('dashboard/fetchTopMeals', async () =>
  getTopMeals(4),
)

export const fetchRecentOrders = createAsyncThunk('dashboard/fetchRecentOrders', async () => {
  const res = await getOrders({ page: 1, pageSize: 10 })
  return res.items
})

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchSummary.pending, state => { state.summaryLoading = true; state.summaryError = null })
      .addCase(fetchSummary.fulfilled, (state, action) => { state.summaryLoading = false; state.summary = action.payload })
      .addCase(fetchSummary.rejected, (state, action) => { state.summaryLoading = false; state.summaryError = action.error.message ?? 'Failed' })

      .addCase(fetchWeeklyOrders.pending, state => { state.weeklyLoading = true; state.weeklyError = null })
      .addCase(fetchWeeklyOrders.fulfilled, (state, action) => { state.weeklyLoading = false; state.weeklyOrders = action.payload })
      .addCase(fetchWeeklyOrders.rejected, (state, action) => { state.weeklyLoading = false; state.weeklyError = action.error.message ?? 'Failed' })

      .addCase(fetchTopMeals.pending, state => { state.topMealsLoading = true; state.topMealsError = null })
      .addCase(fetchTopMeals.fulfilled, (state, action) => { state.topMealsLoading = false; state.topMeals = action.payload })
      .addCase(fetchTopMeals.rejected, (state, action) => { state.topMealsLoading = false; state.topMealsError = action.error.message ?? 'Failed' })

      .addCase(fetchRecentOrders.pending, state => { state.recentLoading = true; state.recentError = null })
      .addCase(fetchRecentOrders.fulfilled, (state, action) => { state.recentLoading = false; state.recentOrders = action.payload })
      .addCase(fetchRecentOrders.rejected, (state, action) => { state.recentLoading = false; state.recentError = action.error.message ?? 'Failed' })
  },
})

export default dashboardSlice.reducer
