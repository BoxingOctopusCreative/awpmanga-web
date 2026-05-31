import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AgeGate } from '@/components/AgeGate';

const mockRefresh = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: mockRefresh }),
}));

describe('AgeGate', () => {
  beforeEach(() => {
    mockRefresh.mockReset();
    global.fetch = jest.fn();
  });

  it('renders verification copy and actions', () => {
    render(<AgeGate />);
    expect(screen.getByText('Age verification')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /i am 18 or older/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /leave/i })).toHaveAttribute('href', '/books');
  });

  it('refreshes after successful confirmation', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValue({ ok: true });

    render(<AgeGate />);
    await user.click(screen.getByRole('button', { name: /i am 18 or older/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/age-verification', { method: 'POST' });
      expect(mockRefresh).toHaveBeenCalled();
    });
  });

  it('shows an error when confirmation fails', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValue({ ok: false });

    render(<AgeGate />);
    await user.click(screen.getByRole('button', { name: /i am 18 or older/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/something went wrong/i);
    expect(mockRefresh).not.toHaveBeenCalled();
  });
});
