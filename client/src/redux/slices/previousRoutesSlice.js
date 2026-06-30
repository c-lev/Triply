import { createSlice } from '@reduxjs/toolkit';
const initialState = { routes: [] };
const previousRoutesSlice = createSlice({
    name: 'previousRoutes',
    initialState,
    reducers: {
        addPreviousRoute(state, action) {
            state.routes.push(action.payload);
        },
    },
});
export const { addPreviousRoute } = previousRoutesSlice.actions;
export default previousRoutesSlice.reducer;
