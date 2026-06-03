import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StepOneState {
  date: string;
  time: string;
  style: string;
  categories: string[];
}

const initialState: StepOneState = {
  date: '',
  time: '',
  style: '',
  categories: [],
};

const stepOneSlice = createSlice({
  name: 'stepOne',
  initialState,
  reducers: {
    setStepOneData(state, action: PayloadAction<StepOneState>) {
      return action.payload;
    },
  },
});

export const { setStepOneData } = stepOneSlice.actions;
export default stepOneSlice.reducer;