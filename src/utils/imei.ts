import { ImeiLookupResult } from '../types';

export type ImeiRecord = {
  status: 'safe' | 'stolen' | 'blacklisted';
  device: string;
  owner: string;
  notes: string;
};

export type ImeiDatabase = Record<string, ImeiRecord>;

const VALID_IMEI_PATTERN = /^\d{15}$/;
const VALID_PASSPORT_PATTERN = /^\d{4}-\d{4}-[A-Z0-9]{4}$/i;

export function normalizeImei(query: string): string {
  return (query || '').trim().replace(/\s+/g, '').toUpperCase();
}

export function isValidImeiFormat(query: string): boolean {
  const normalized = normalizeImei(query);
  return VALID_IMEI_PATTERN.test(normalized) || VALID_PASSPORT_PATTERN.test(normalized);
}

export function lookupImei(query: string, db: ImeiDatabase): ImeiLookupResult {
  const normalized = normalizeImei(query);
  if (!normalized) {
    return { status: 'not_found', notes: 'Please enter an IMEI or device passport ID.' };
  }

  if (!isValidImeiFormat(normalized)) {
    return {
      status: 'not_found',
      notes: 'Invalid format. Enter a 15-digit IMEI or a passport ID like 8829-1029-XXXX.',
    };
  }

  const exact = db[normalized];
  if (exact) {
    return { ...exact };
  }

  const folded = Object.entries(db).find(([key]) => normalizeImei(key) === normalized);
  if (folded) {
    return { ...folded[1] };
  }

  return {
    status: 'not_found',
    notes: 'No registry record found for this IMEI. Only devices registered with IMEIhubspot return results.',
  };
}
