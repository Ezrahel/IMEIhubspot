import { IncidentDraft, IncidentReport, TimelineItem } from '../types';

export function createCaseId(now: Date = new Date()): string {
  const year = now.getFullYear();
  const seq = Math.floor(1000 + Math.random() * 9000);
  return `SEN-${year}-${seq}`;
}

export function createReportId(now: Date = new Date()): string {
  return `case-${now.getTime()}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function buildCaseFromDraft(draft: IncidentDraft, now: Date = new Date()): IncidentReport {
  return {
    id: createReportId(now),
    caseId: createCaseId(now),
    deviceId: draft.deviceId,
    deviceName: draft.deviceName,
    deviceImei: draft.deviceImei,
    date: draft.date,
    time: draft.time,
    lastLocationAddress: draft.lastLocationAddress,
    gpsCoordinates: draft.gpsCoordinates,
    description: draft.description,
    rewardEnabled: draft.rewardEnabled,
    rewardAmount: draft.rewardAmount,
    ownershipProofFiles: draft.ownershipProofFiles,
    evidenceFiles: draft.evidenceFiles,
    priority: 'PRIORITY ALPHA',
    recoveryEstimate: 84,
    status: 'investigating',
  };
}

export function buildTimeline(draft: IncidentDraft, caseId: string, now: Date = new Date()): TimelineItem[] {
  const stamp = (offsetMin: number) => {
    const d = new Date(now.getTime() - offsetMin * 60_000);
    return `${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}`;
  };
  const location = draft.lastLocationAddress || 'last known location';

  return [
    {
      id: `tl-${now.getTime()}-1`,
      title: 'Report Filed',
      description: 'Initial report submitted with serial number and proof of ownership. Verified by AI IMEIhubspot Analyst.',
      timestamp: stamp(0),
      status: 'completed',
    },
    {
      id: `tl-${now.getTime()}-2`,
      title: 'Police Interceptor Notified',
      description: `Digital dossier transmitted to law enforcement network (Case: ${caseId}). Officer J. Miller assigned.`,
      timestamp: stamp(1),
      status: 'completed',
    },
    {
      id: `tl-${now.getTime()}-3`,
      title: 'Global Blacklist Active',
      description: 'IMEI and serial number broadcast to the certified resale partner and border customs network.',
      timestamp: stamp(2),
      status: 'completed',
    },
    {
      id: `tl-${now.getTime()}-4`,
      title: 'Encrypted Lead Triangulation',
      description: `Beacon pinged near ${location}. Active signal monitoring in progress.`,
      timestamp: 'Live • Active',
      status: 'active',
      tags: ['SIGNAL STRENGTH: HIGH', 'CONFIDENCE: 94%'],
    },
    {
      id: `tl-${now.getTime()}-5`,
      title: 'Field Recovery Action',
      description: 'Coordinated retrieval with local law enforcement or authorized security partners.',
      timestamp: 'Pending',
      status: 'pending',
    },
  ];
}
