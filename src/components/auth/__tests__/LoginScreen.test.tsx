import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const mockRequestEmailOtp = vi.fn();
const mockVerifyEmailOtp = vi.fn();
const mockClearAuthError = vi.fn();
let mockAuthError: string | null = null;

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    requestEmailOtp: mockRequestEmailOtp,
    verifyEmailOtp: mockVerifyEmailOtp,
    authError: mockAuthError,
    clearAuthError: mockClearAuthError,
  }),
}));

import { LoginScreen } from '../LoginScreen';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  mockAuthError = null;
});

describe('LoginScreen', () => {
  it('transitions from email step to 6-digit OTP verification step and submits token', async () => {
    mockRequestEmailOtp.mockResolvedValueOnce({ ok: true });
    mockVerifyEmailOtp.mockResolvedValueOnce({ ok: true });

    render(<LoginScreen />);

    const emailInput = screen.getByLabelText(/Email Address/i);
    fireEvent.change(emailInput, { target: { value: 'learner@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Verification Code/i }));

    await waitFor(() => {
      expect(mockRequestEmailOtp).toHaveBeenCalledWith('learner@example.com');
    });

    const otpInput = await screen.findByLabelText(/Verification Code/i);
    fireEvent.change(otpInput, { target: { value: '482910' } });
    fireEvent.click(screen.getByRole('button', { name: /Verify & Sign In/i }));

    await waitFor(() => {
      expect(mockVerifyEmailOtp).toHaveBeenCalledWith('learner@example.com', '482910');
    });
  });

  it('displays unauthorized error alert when authError is set', () => {
    mockAuthError = 'This email address is not authorized for access.';
    render(<LoginScreen />);
    expect(screen.getByRole('alert').textContent).toContain('not authorized');
  });
});
