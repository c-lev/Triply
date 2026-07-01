// import React from 'react';
// import { render, screen, fireEvent, waitFor } from '@testing-library/react';
// import { vi } from 'vitest';
// import Step2 from './Step2';
// import { setStepTwoData } from '../../redux/slices/stepTwoSlice';

// /* ---------------- mocks ---------------- */

// const mockNavigate = vi.fn();
// const mockDispatch = vi.fn();

// vi.mock('react-router-dom', () => ({
//   useNavigate: () => mockNavigate,
// }));

// vi.mock('react-redux', () => ({
//   useDispatch: () => mockDispatch,
//   useSelector: (cb: any) =>
//     cb({
//       stepTwo: {
//         region: '',
//         duration: 2,
//         startLocation: '',
//       },
//     }),
// }));

// vi.mock('../../api/axiosClient', () => ({
//   default: {
//     get: vi.fn(() =>
//       Promise.resolve({
//         data: ['צפון', 'דרום', 'מרכז'],
//       })
//     ),
//   },
// }));

// vi.mock('../../redux/slices/stepTwoSlice', () => ({
//   setStepTwoData: vi.fn((payload) => ({
//     type: 'stepTwo/setStepTwoData',
//     payload,
//   })),
// }));

// /* ---------------- tests ---------------- */

// describe('Step2', () => {
//   beforeEach(() => {
//     vi.clearAllMocks();
//   });

//   test('renders and loads areas from API', async () => {
//     render(<Step2 />);

//     await waitFor(() => {
//       expect(screen.getByText('צפון')).toBeInTheDocument();
//     });
//   });

//   test('dispatches region change', async () => {
//     render(<Step2 />);

//     await waitFor(() => screen.getByText('צפון'));

//     fireEvent.change(screen.getByRole('combobox'), {
//       target: { value: 'צפון' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//     expect(setStepTwoData).toHaveBeenCalled();
//   });

//   test('dispatches duration change', () => {
//     render(<Step2 />);

//     fireEvent.change(screen.getByPlaceholderText('אורך זמן בשעות'), {
//       target: { value: '5' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//   });

//   test('dispatches location change', () => {
//     render(<Step2 />);

//     fireEvent.change(screen.getByPlaceholderText('מיקום יציאה'), {
//       target: { value: 'תל אביב' },
//     });

//     expect(mockDispatch).toHaveBeenCalled();
//   });

//   test('navigates next', () => {
//     render(<Step2 />);

//     fireEvent.click(screen.getByText('הבא'));

//     expect(mockNavigate).toHaveBeenCalledWith('/summary');
//   });

//   test('navigates prev', () => {
//     render(<Step2 />);

//     fireEvent.click(screen.getByText('הקודם'));

//     expect(mockNavigate).toHaveBeenCalledWith('/step1');
//   });
// });