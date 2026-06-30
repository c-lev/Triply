import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    date: '',
    style: '',
    interests: [],
    region: '',
    duration: 0,
    startLocation: '',
};
const tripSlice = createSlice({
    name: 'trip',
    initialState,
    reducers: {
        setDate(state, action) { state.date = action.payload; },
        setStyle(state, action) { state.style = action.payload; },
        setInterests(state, action) { state.interests = action.payload; },
        setRegion(state, action) { state.region = action.payload; },
        setDuration(state, action) { state.duration = action.payload; },
        setStartLocation(state, action) { state.startLocation = action.payload; },
    },
});
export const { setDate, setStyle, setInterests, setRegion, setDuration, setStartLocation } = tripSlice.actions;
export default tripSlice.reducer;
