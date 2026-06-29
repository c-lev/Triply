import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from './Login';
import { vi } from 'vitest';
import axiosClient from '../../api/axioaClient';

// mock navigate
const mockedNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  };
});

// mock axios
vi.mock('../../api/axioaClient', () => ({
  default: {
    post: vi.fn(),
  },
}));

describe('Login Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders login form', () => {
    render(<Login />);

    expect(screen.getByText('ברוכים הבאים')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'התחבר' })).toBeDisabled();
  });

  test('shows validation error for invalid input', async () => {
    render(<Login />);

    const input = screen.getByLabelText('טלפון או אימייל');

    await userEvent.type(input, 'aaa');
    input.blur();

    expect(
      await screen.findByText('יש למלא טלפון או אימייל תקינים')
    ).toBeInTheDocument();
  });

  test('enables button when form is valid', async () => {
    render(<Login />);

    await userEvent.type(screen.getByLabelText('שם משתמש'), 'ישראל');
    await userEvent.type(screen.getByLabelText('טלפון או אימייל'), 'test@test.com');

    expect(screen.getByRole('button', { name: 'התחבר' })).toBeEnabled();
  });

  test('successful login calls API and navigates', async () => {
    (axiosClient.post as any).mockResolvedValue({ data: {} });

    render(<Login />);

    await userEvent.type(screen.getByLabelText('שם משתמש'), 'ישראל');
    await userEvent.type(screen.getByLabelText('טלפון או אימייל'), 'test@test.com');

    await userEvent.click(screen.getByRole('button', { name: 'התחבר' }));

    await waitFor(() => {
      expect(axiosClient.post).toHaveBeenCalled();
      expect(mockedNavigate).toHaveBeenCalledWith('/step1');
    });
  });

  test('does not submit when form is invalid', async () => {
    render(<Login />);

    await userEvent.type(screen.getByLabelText('שם משתמש'), 'ישראל');
    await userEvent.type(screen.getByLabelText('טלפון או אימייל'), 'aaa');

    await userEvent.click(screen.getByRole('button', { name: 'התחבר' }));

    expect(axiosClient.post).not.toHaveBeenCalled();
    expect(mockedNavigate).not.toHaveBeenCalled();
  });

  test('pressing Enter submits form when valid', async () => {
    (axiosClient.post as any).mockResolvedValue({ data: {} });

    render(<Login />);

    await userEvent.type(screen.getByLabelText('שם משתמש'), 'ישראל');
    await userEvent.type(screen.getByLabelText('טלפון או אימייל'), 'test@test.com');

    await userEvent.keyboard('{Enter}');

    await waitFor(() => {
      expect(axiosClient.post).toHaveBeenCalled();
      expect(mockedNavigate).toHaveBeenCalledWith('/step1');
    });
  });
});