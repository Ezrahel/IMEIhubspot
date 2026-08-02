import { describe, it, expect } from 'vitest';
import { formatFileSize, toLocalDateInput, toLocalTimeInput, formatIncidentTimestamp } from './format';

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(0)).toBe('0 B');
    expect(formatFileSize(512)).toBe('512 B');
  });
  it('formats kilobytes and megabytes', () => {
    expect(formatFileSize(2048)).toBe('2 KB');
    expect(formatFileSize(4.2 * 1024 * 1024)).toBe('4.2 MB');
  });
  it('handles invalid input', () => {
    expect(formatFileSize(-1)).toBe('0 B');
    expect(formatFileSize(NaN)).toBe('0 B');
  });
});

describe('toLocalDateInput', () => {
  it('formats a date as YYYY-MM-DD', () => {
    expect(toLocalDateInput(new Date(2026, 7, 2))).toBe('2026-08-02');
  });
});

describe('toLocalTimeInput', () => {
  it('formats a time as HH:MM', () => {
    expect(toLocalTimeInput(new Date(2026, 7, 2, 9, 5))).toBe('09:05');
  });
});

describe('formatIncidentTimestamp', () => {
  it('renders date and time with UTC suffix', () => {
    expect(formatIncidentTimestamp('2026-08-02', '14:32')).toBe('2026-08-02 @ 14:32 UTC');
  });
});
