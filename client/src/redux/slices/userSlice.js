import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    username: '',
    phoneOrEmail: '',
};
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action) {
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
