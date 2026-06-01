// 
import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../features/user/userSlice' // דוגמה לסלייס של המשתמש
import tripReducer from '../features/trip/tripSlice' // דוגמה לסלייס של המסלול

export const store = configureStore({
  reducer: {
    user: userReducer,
    trip: tripReducer,
  },
  devTools: true,
})

// סוגים לשימוש ב-Redux + TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch