export type PageView =
  | 'landing'
  | 'select-device'
  | 'incident-details'
  | 'review-submit'
  | 'active-case'
  | 'devices'
  | 'dashboard';

export type DeviceStatus = 'active' | 'synced' | 'reported_stolen' | 'recovered' | 'offline';
export type DeviceType = 'laptop' | 'smartphone' | 'tablet' | 'other';

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  imei: string;
  serialNumber: string;
  status: DeviceStatus;
  lastSync: string;
  specs: string;
  ownerName?: string;
  location?: string;
  iconName?: string;
}

export interface IncidentFile {
  name: string;
  size: string;
  progress: number;
  status?: string;
}

export interface IncidentDraft {
  deviceId: string;
  deviceName: string;
  deviceImei: string;
  date: string;
  time: string;
  lastLocationAddress: string;
  gpsCoordinates?: string;
  description: string;
  rewardEnabled: boolean;
  rewardAmount: number;
  ownershipProofFiles: IncidentFile[];
  evidenceFiles: IncidentFile[];
}

export interface IncidentReport {
  id: string;
  deviceId: string;
  deviceName: string;
  deviceImei: string;
  date: string;
  time: string;
  lastLocationAddress: string;
  gpsCoordinates?: string;
  description: string;
  rewardEnabled: boolean;
  rewardAmount: number;
  ownershipProofFiles: IncidentFile[];
  evidenceFiles: IncidentFile[];
  priority: 'PRIORITY ALPHA' | 'HIGH PRIORITY' | 'STANDARD';
  recoveryEstimate: number;
  caseId: string;
  status: 'investigating' | 'recovered' | 'blacklisted' | 'closed';
}

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'active' | 'pending';
  badgeText?: string;
  tags?: string[];
  confidenceScore?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'investigator' | 'user' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
  avatarUrl?: string;
}

export type ImeiLookupResult =
  | { status: 'safe' | 'stolen' | 'blacklisted'; device: string; owner: string; notes: string }
  | { status: 'not_found'; notes: string };
