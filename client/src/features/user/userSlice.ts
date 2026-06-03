import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  username: string
  loggedIn: boolean
}

const initialState: UserState = {
  username: '',
  loggedIn: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUsername(state, action: PayloadAction<string>) {
      state.username = action.payload
    },
    login(state) {
      state.loggedIn = true
    },
    logout(state) {
      state.loggedIn = false
      state.username = ''
    },
  },
})

export const { setUsername, login, logout } = userSlice.actions
export default userSlice.reducer