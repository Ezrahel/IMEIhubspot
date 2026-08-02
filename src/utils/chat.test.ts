import { describe, it, expect } from 'vitest';
import { getFallbackReply, INVESTIGATOR_NAME } from './chat';

describe('getFallbackReply', () => {
  const ctx = { caseId: 'SEN-2026-1234', rewardAmount: 500, lastLocationAddress: 'Shoreditch' };

  it('acknowledges and returns a default reply', () => {
    const reply = getFallbackReply('here is an update about the device', ctx);
    expect(reply).toContain('dossier');
  });

  it('answers CCTV/camera queries', () => {
    const reply = getFallbackReply('have you pulled the CCTV footage?', ctx);
    expect(reply.toLowerCase()).toContain('cctv');
  });

  it('references the case file for police queries', () => {
    const reply = getFallbackReply('has the police warrant been issued?', ctx);
    expect(reply).toContain('SEN-2026-1234');
  });

  it('references the reward amount for reward queries', () => {
    const reply = getFallbackReply('is the reward money still active?', ctx);
    expect(reply).toContain('$500');
  });

  it('uses a sensible default case id when no case is provided', () => {
    const reply = getFallbackReply('police status?');
    expect(reply).toContain('ACTIVE-CASE');
  });
});

describe('INVESTIGATOR_NAME', () => {
  it('matches the on-screen persona', () => {
    expect(INVESTIGATOR_NAME).toBe('Investigator J. Miller');
  });
});
