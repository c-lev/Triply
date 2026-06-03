import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StepTwoState {
  region: string;
  duration: number;
  startLocation: string;
}

const initialState: StepTwoState = {
  region: '',
  duration: 0,
  startLocation: '',
};

const stepTwoSlice = createSlice({
  name: 'stepTwo',
  initialState,
  reducers: {
    setStepTwoData(state, action: PayloadAction<StepTwoState>) {
      return action.payload;
    },
  },
});

export const { setStepTwoData } = stepTwoSlice.actions;
export default stepTwoSlice.reducer;