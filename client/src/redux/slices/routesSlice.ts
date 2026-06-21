// slices/routesSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RouteItem {
  id: string;
  username: string;
  routeData: any;
  createdAt: string;
}

interface RoutesState {
  routes: RouteItem[];
}

const initialState: RoutesState = {
  routes: [],
};

const routesSlice = createSlice({
  name: 'routes',
  initialState,
  reducers: {
    addRoute(state, action: PayloadAction<RouteItem>) {
      state.routes.push(action.payload);
    },
  },
});

export const { addRoute } = routesSlice.actions;
export default routesSlice.reducer;