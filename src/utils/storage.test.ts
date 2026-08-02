import { describe, it, expect, beforeEach } from 'vitest';
import { loadState, saveState, clearState, STORAGE_KEYS } from './storage';

describe('storage helpers', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns the fallback when nothing is stored', () => {
    expect(loadState(STORAGE_KEYS.devices, 'default')).toBe('default');
  });

  it('round-trips JSON values', () => {
    const value = { a: 1, b: ['x', 'y'] };
    saveState(STORAGE_KEYS.currentCase, value);
    expect(loadState(STORAGE_KEYS.currentCase, null)).toEqual(value);
  });

  it('returns the fallback when stored JSON is corrupt', () => {
    window.localStorage.setItem(STORAGE_KEYS.chat, '{not json');
    expect(loadState(STORAGE_KEYS.chat, 'fallback')).toBe('fallback');
  });

  it('clears stored values', () => {
    saveState(STORAGE_KEYS.draft, { ok: true });
    clearState(STORAGE_KEYS.draft);
    expect(loadState(STORAGE_KEYS.draft, null)).toBeNull();
  });
});
