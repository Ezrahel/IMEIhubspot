import { Device, IncidentReport, TimelineItem, ChatMessage } from '../types';

export const INITIAL_DEVICES: Device[] = [
  {
    id: 'dev-1',
    name: 'MacBook Pro 16"',
    type: 'laptop',
    imei: '8829-1029-XXXX',
    serialNumber: 'C02XJ0L9982X',
    status: 'reported_stolen',
    lastSync: '2 min ago',
    specs: 'M3 Max • 64GB RAM • 2TB SSD',
    ownerName: 'Enterprise Fleet Admin',
    location: 'Shoreditch High St, London E1 6GJ',
  },
  {
    id: 'dev-2',
    name: 'iPhone 15 Pro',
    type: 'smartphone',
    imei: '1203-9921-XXXX',
    serialNumber: 'F2LWM90115P',
    status: 'synced',
    lastSync: '4 hours ago',
    specs: '256GB • Titanium Natural',
    ownerName: 'Ademola Olushola',
    location: 'Victoria Island, Lagos',
  },
  {
    id: 'dev-3',
    name: 'iPad Pro M2',
    type: 'tablet',
    imei: '4492-3321-XXXX',
    serialNumber: 'DMPZK88142M',
    status: 'offline',
    lastSync: 'Offline since Friday',
    specs: '12.9" • 512GB Wi-Fi + Cellular',
    ownerName: 'Ademola Olushola',
    location: 'Ikeja, Lagos',
  },
  {
    id: 'dev-4',
    name: 'Dell XPS 15 Enterprise',
    type: 'laptop',
    imei: '9940-1120-XXXX',
    serialNumber: '7X99102-XPS15',
    status: 'active',
    lastSync: '15 min ago',
    specs: 'Core i9 • 32GB RAM • RTX 4070',
    ownerName: 'Logistics Van #04',
    location: 'San Francisco, CA',
  }
];

export const INITIAL_TIMELINE: TimelineItem[] = [
  {
    id: 'tl-1',
    title: 'Report Filed',
    description: 'Initial report submitted with serial number and proof of ownership. Case verified by AI analyst.',
    timestamp: 'Jul 12, 14:32',
    status: 'completed',
  },
  {
    id: 'tl-2',
    title: 'Police Notified',
    description: 'Digital dossier forwarded to Metropolitan Police Service (ID: MPS-5512-X). Officer J. Miller assigned.',
    timestamp: 'Jul 12, 15:10',
    status: 'completed',
  },
  {
    id: 'tl-3',
    title: 'Global Blacklist Active',
    description: 'IMEI and serial number broadcast to 14,000+ certified resale partners and border customs agents.',
    timestamp: 'Jul 12, 15:15',
    status: 'completed',
  },
  {
    id: 'tl-4',
    title: 'Lead Detected',
    description: 'Encrypted beacon pinged from a known high-risk transit hub. Hotspot analysis in progress.',
    timestamp: 'Live • Just Now',
    status: 'active',
    badgeText: 'Live • Just Now',
    tags: ['SIGNAL STRENGTH: HIGH', 'CONFIDENCE: 94%'],
    confidenceScore: 94,
  },
  {
    id: 'tl-5',
    title: 'Recovery Operation',
    description: 'Coordinated retrieval with local law enforcement or authorized security partners.',
    timestamp: 'Pending',
    status: 'pending',
  }
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'investigator',
    senderName: 'Investigator J. Miller',
    text: "Hello. I've analyzed the latest signal from Shoreditch. The movement pattern suggests the device is in a temporary storage facility. We are currently coordinating with the local precinct for a warrant. Please stay alert for further updates.",
    timestamp: 'Sent 12m ago',
    avatarUrl: '/img/avatar-investigator.jpg',
  }
];

export const INITIAL_CASE: IncidentReport = {
  id: 'case-1',
  caseId: 'SEN-2026-8892',
  deviceId: 'dev-1',
  deviceName: 'MacBook Pro 16" (M3 Max)',
  deviceImei: 'SN-9982-XQ',
  date: '2026-07-12',
  time: '14:32',
  lastLocationAddress: 'Shoreditch High St, London E1 6GJ',
  gpsCoordinates: '51.5246° N, 0.0781° W',
  description: 'Left laptop in sealed bag inside office lounge area. Suspicious vehicle observed on street cam at 14:15.',
  rewardEnabled: true,
  rewardAmount: 500,
  ownershipProofFiles: [
    { name: 'receipt_01.pdf', progress: 100, size: '2.4 MB' }
  ],
  evidenceFiles: [
    { name: 'street_cam_shot.jpg', progress: 100, size: '4.1 MB', status: 'Verified' }
  ],
  priority: 'PRIORITY ALPHA',
  recoveryEstimate: 84,
  status: 'investigating',
};

// Known test IMEIs for instant lookup in the landing demo
export const MOCK_IMEI_DATABASE: Record<string, { status: 'safe' | 'stolen' | 'blacklisted'; device: string; owner: string; notes: string }> = {
  '8829-1029-XXXX': {
    status: 'stolen',
    device: 'MacBook Pro 16" (M3 Max)',
    owner: 'SENT-****-982',
    notes: 'FLAGGED STOLEN - Active investigation SEN-2026-8892 in progress.'
  },
  '1203-9921-XXXX': {
    status: 'safe',
    device: 'iPhone 15 Pro (256GB)',
    owner: 'SENT-****-412',
    notes: 'SAFE TO PURCHASE - Verified clean ownership certificate.'
  },
  '4492-3321-XXXX': {
    status: 'safe',
    device: 'iPad Pro M2 12.9"',
    owner: 'SENT-****-412',
    notes: 'SAFE TO PURCHASE - No theft reports found.'
  },
  '352012345678901': {
    status: 'blacklisted',
    device: 'Samsung Galaxy S23 Ultra',
    owner: 'SENT-****-109',
    notes: 'GLOBAL BLACKLIST ACTIVE - Blacklisted by GSMA registry.'
  }
};
