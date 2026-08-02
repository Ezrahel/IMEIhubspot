import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders the landing view with the demo notice', () => {
    render(<App />);
    expect(screen.getByText(/Interactive Product Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/NIGERIA'S FIRST UNIFIED DEVICE REGISTRY/i)).toBeInTheDocument();
  });

  it('returns "not found" for an unregistered IMEI instead of faking a clean result', async () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Enter IMEI or Serial Number/i), {
      target: { value: '352012345678999' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Verify IMEI$/i }));
    expect(
      await screen.findByText(/No registry record found/i, { selector: 'p' }, { timeout: 10000 }),
    ).toBeInTheDocument();
  });

  it('flags a registered stolen IMEI', async () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Enter IMEI or Serial Number/i), {
      target: { value: '8829-1029-XXXX' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Verify IMEI$/i }));
    expect(
      await screen.findByText(/FLAGGED STOLEN/i, { selector: 'span' }, { timeout: 10000 }),
    ).toBeInTheDocument();
  });
});
