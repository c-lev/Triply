// slices/routesSlice.ts
import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    routes: [],
};
const routesSlice = createSlice({
    name: 'routes',
    initialState,
    reducers: {
        addRoute(state, action) {
            state.routes.push(action.payload);
        },
    },
});
export const { addRoute } = routesSlice.actions;
export default routesSlice.reducer;
