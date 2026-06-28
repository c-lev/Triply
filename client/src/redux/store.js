// store.ts
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import stepOneReducer from './slices/stepOneSlice';
import stepTwoReducer from './slices/stepTwoSlice';
import previousRoutesReducer from './slices/previousRoutesSlice';
import routesReducer from './slices/routesSlice';
export const store = configureStore({
    reducer: {
        user: userReducer,
        stepOne: stepOneReducer,
        stepTwo: stepTwoReducer,
        previousRoutes: previousRoutesReducer,
        routes: routesReducer,
    },
});
