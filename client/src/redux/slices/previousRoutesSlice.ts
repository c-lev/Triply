import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PreviousRoutesState {
  routes: any[];
}

const initialState: PreviousRoutesState = { routes: [] };

const previousRoutesSlice = createSlice({
  name: 'previousRoutes',
  initialState,
  reducers: {
    addPreviousRoute(state, action: PayloadAction<any>) {
      state.routes.push(action.payload);
    },
  },
});

export const { addPreviousRoute } = previousRoutesSlice.actions;
export default previousRoutesSlice.reducer;