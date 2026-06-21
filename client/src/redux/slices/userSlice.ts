
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  username: string;
  phoneOrEmail: string;
}

const initialState: UserState = {
  username: '',
  phoneOrEmail: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<{ username: string; phoneOrEmail: string }>) {
      state.username = action.payload.username;
      state.phoneOrEmail = action.payload.phoneOrEmail;
    },
    clearUser(state) {
      state.username = '';
      state.phoneOrEmail = '';
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;