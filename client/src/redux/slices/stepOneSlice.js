import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    date: '',
    time: '',
    style: '',
    categories: [],
};
const stepOneSlice = createSlice({
    name: 'stepOne',
    initialState,
    reducers: {
        setStepOneData(state, action) {
            return action.payload;
        },
    },
});
export const { setStepOneData } = stepOneSlice.actions;
export default stepOneSlice.reducer;
