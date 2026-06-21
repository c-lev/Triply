// // Step2.test.tsx
// import React from 'react';
// import { render, screen, fireEvent } from '@testing-library/react';
// import '@testing-library/jest-dom';

// import Step2 from './Step2';
// import { setStepTwoData } from '../../redux/slices/stepTwoSlice';

// const mockNavigate = jest.fn();
// const mockDispatch = jest.fn();

// jest.mock('react-router-dom', () => ({
//   useNavigate: () => mockNavigate,
// }));

// jest.mock('react-redux', () => ({
//   useDispatch: () => mockDispatch,
//   useSelector: (selector: any) =>
//     selector({
//       stepTwo: {
//         region: 'מרכז',
//         duration: 3,
//         startLocation: 'תל אביב',
//       },
//     }),
// }));

// jest.mock('../../redux/slices/stepTwoSlice', () => ({
//   setStepTwoData: jest.fn((payload) => ({
//     type: 'stepTwo/setStepTwoData',
//     payload,
//   })),
// }));

// describe('Step2 Component', () => {
//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   test('renders initial values from redux', () => {
//     render(<Step2 />);

//     expect(screen.getByDisplayValue('מרכז')).toBeInTheDocument();
//     expect(screen.getByDisplayValue('3')).toBeInTheDocument();
//     expect(screen.getByDisplayValue('תל אביב')).toBeInTheDocument();
//   });

//   test('dispatches region change', () => {
//     render(<Step2 />);

//     fireEvent.change(screen.getByDisplayValue('מרכז'), {
//       target: { value: 'צפון' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//     expect(setStepTwoData).toHaveBeenCalledWith({
//       region: 'צפון',
//       duration: 3,
//       startLocation: 'תל אביב',
//     });
//   });

//   test('dispatches duration change', () => {
//     render(<Step2 />);

//     fireEvent.change(screen.getByPlaceholderText('אורך זמן בשעות'), {
//       target: { value: '5' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//     expect(setStepTwoData).toHaveBeenCalledWith({
//       region: 'מרכז',
//       duration: 5,
//       startLocation: 'תל אביב',
//     });
//   });

//   test('dispatches location change', () => {
//     render(<Step2 />);

//     fireEvent.change(screen.getByPlaceholderText('מיקום יציאה'), {
//       target: { value: 'חיפה' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//     expect(setStepTwoData).toHaveBeenCalledWith({
//       region: 'מרכז',
//       duration: 3,
//       startLocation: 'חיפה',
//     });
//   });

//   test('navigates to summary on next', () => {
//     render(<Step2 />);

//     fireEvent.click(screen.getByText('הבא'));

//     expect(mockDispatch).toHaveBeenCalled();
//     expect(mockNavigate).toHaveBeenCalledWith('/summary');
//   });

//   test('navigates back on prev', () => {
//     render(<Step2 />);

//     fireEvent.click(screen.getByText('הקודם'));

//     expect(mockNavigate).toHaveBeenCalledWith('/step1');
//   });
// });