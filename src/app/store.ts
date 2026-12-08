import { configureStore } from '@reduxjs/toolkit'
import dashboardReducer from '@/features/dashboard/dashboardSlice'
import ordersReducer from '@/features/orders/ordersSlice'

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    orders: ordersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
