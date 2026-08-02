import { describe, it, expect } from 'vitest';
import { createCaseId, createReportId, buildCaseFromDraft, buildTimeline } from './case';
import { IncidentDraft } from '../types';

const draft: IncidentDraft = {
  deviceId: 'dev-2',
  deviceName: 'iPhone 15 Pro',
  deviceImei: '1203-9921-XXXX',
  date: '2026-08-02',
  time: '14:32',
  lastLocationAddress: 'Victoria Island, Lagos',
  gpsCoordinates: '6.4281° N, 3.4219° E',
  description: 'Stolen from vehicle.',
  rewardEnabled: true,
  rewardAmount: 500,
  ownershipProofFiles: [{ name: 'receipt.pdf', size: '2.4 MB', progress: 100 }],
  evidenceFiles: [{ name: 'cctv.jpg', size: '4.1 MB', progress: 100, status: 'Attached' }],
};

const FIXED_DATE = new Date('2026-08-02T12:00:00Z');

describe('createCaseId', () => {
  it('formats as SEN-<year>-<4 digits> using the current year', () => {
    const id = createCaseId(FIXED_DATE);
    expect(id).toMatch(/^SEN-2026-\d{4}$/);
  });
});

describe('createReportId', () => {
  it('is unique per call', () => {
    expect(createReportId(FIXED_DATE)).not.toBe(createReportId(FIXED_DATE));
  });
});

describe('buildCaseFromDraft', () => {
  it('carries device + incident fields through to the report', () => {
    const report = buildCaseFromDraft(draft, FIXED_DATE);
    expect(report.deviceName).toBe('iPhone 15 Pro');
    expect(report.deviceImei).toBe('1203-9921-XXXX');
    expect(report.lastLocationAddress).toBe('Victoria Island, Lagos');
    expect(report.rewardAmount).toBe(500);
    expect(report.status).toBe('investigating');
    expect(report.priority).toBe('PRIORITY ALPHA');
    expect(report.caseId).toMatch(/^SEN-2026-\d{4}$/);
  });
});

describe('buildTimeline', () => {
  it('interpolates the report location and case id', () => {
    const timeline = buildTimeline(draft, 'SEN-2026-1234', FIXED_DATE);
    expect(timeline).toHaveLength(5);
    const lead = timeline[3];
    expect(lead.status).toBe('active');
    expect(lead.description).toContain('Victoria Island, Lagos');
    expect(timeline[1].description).toContain('SEN-2026-1234');
  });

  it('falls back to a generic location when none provided', () => {
    const noLoc = { ...draft, lastLocationAddress: '' };
    const timeline = buildTimeline(noLoc, 'SEN-2026-1234', FIXED_DATE);
    expect(timeline[3].description).toContain('last known location');
  });
});
