import { IncidentReport } from '../types';

interface ChatResponse {
  text: string;
  source: 'gemini' | 'rule';
}

export async function fetchInvestigatorReply(
  text: string,
  currentCase?: Partial<IncidentReport>,
): Promise<string | null> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        caseId: currentCase?.caseId,
        deviceName: currentCase?.deviceName,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as ChatResponse;
    if (!data || typeof data.text !== 'string' || !data.text) return null;
    return data.text;
  } catch {
    return null;
  }
}

export async function submitReportToApi(report: IncidentReport): Promise<boolean> {
  try {
    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report),
    });
    return res.ok;
  } catch {
    return false;
  }
}
