import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    region: '',
    duration: 0,
    startLocation: '',
};
const stepTwoSlice = createSlice({
    name: 'stepTwo',
    initialState,
    reducers: {
        setStepTwoData(state, action) {
            return action.payload;
        },
    },
});
export const { setStepTwoData } = stepTwoSlice.actions;
export default stepTwoSlice.reducer;
