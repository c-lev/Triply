import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    username: '',
    loggedIn: false,
};
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUsername(state, action) {
            state.username = action.payload;
        },
        login(state) {
            state.loggedIn = true;
        },
        logout(state) {
            state.loggedIn = false;
            state.username = '';
        },
    },
});
export const { setUsername, login, logout } = userSlice.actions;
export default userSlice.reducer;
