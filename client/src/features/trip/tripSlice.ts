import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface TripState {
  date: string
  style: string
  interests: string[]
  region: string
  duration: number
  startLocation: string
}

const initialState: TripState = {
  date: '',
  style: '',
  interests: [],
  region: '',
  duration: 0,
  startLocation: '',
}

const tripSlice = createSlice({
  name: 'trip',
  initialState,
  reducers: {
    setDate(state, action: PayloadAction<string>) { state.date = action.payload },
    setStyle(state, action: PayloadAction<string>) { state.style = action.payload },
    setInterests(state, action: PayloadAction<string[]>) { state.interests = action.payload },
    setRegion(state, action: PayloadAction<string>) { state.region = action.payload },
    setDuration(state, action: PayloadAction<number>) { state.duration = action.payload },
    setStartLocation(state, action: PayloadAction<string>) { state.startLocation = action.payload },
  },
})

export const { setDate, setStyle, setInterests, setRegion, setDuration, setStartLocation } = tripSlice.actions
export default tripSlice.reducer