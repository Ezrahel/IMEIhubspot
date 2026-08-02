import { describe, it, expect } from 'vitest';
import { normalizeImei, isValidImeiFormat, lookupImei } from './imei';
import { MOCK_IMEI_DATABASE } from '../data/mockData';

describe('normalizeImei', () => {
  it('trims and uppercases input', () => {
    expect(normalizeImei('  1203-9921-xxxx  ')).toBe('1203-9921-XXXX');
    expect(normalizeImei('  8829-1029-XXXX  ')).toBe('8829-1029-XXXX');
  });
});

describe('isValidImeiFormat', () => {
  it('accepts a 15-digit IMEI', () => {
    expect(isValidImeiFormat('352012345678901')).toBe(true);
  });
  it('accepts a passport ID', () => {
    expect(isValidImeiFormat('8829-1029-XXXX')).toBe(true);
  });
  it('rejects malformed input', () => {
    expect(isValidImeiFormat('abc')).toBe(false);
    expect(isValidImeiFormat('')).toBe(false);
    expect(isValidImeiFormat('12345')).toBe(false);
  });
});

describe('lookupImei', () => {
  it('returns the record for a known stolen IMEI', () => {
    const result = lookupImei('8829-1029-XXXX', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('stolen');
  });

  it('returns safe for a clean registered IMEI', () => {
    const result = lookupImei('1203-9921-XXXX', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('safe');
  });

  it('matches case-insensitively', () => {
    const result = lookupImei('1203-9921-xxxx', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('safe');
  });

  it('returns not_found for unknown IMEIs instead of faking a result', () => {
    const result = lookupImei('352012345678902', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('not_found');
  });

  it('returns not_found for invalid format', () => {
    const result = lookupImei('hello', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('not_found');
  });

  it('returns not_found for empty input', () => {
    const result = lookupImei('', MOCK_IMEI_DATABASE);
    expect(result.status).toBe('not_found');
  });
});
