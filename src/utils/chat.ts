import { IncidentReport } from '../types';

export const INVESTIGATOR_NAME = 'Investigator J. Miller';
export const INVESTIGATOR_AVATAR = '/img/avatar-investigator.jpg';

type CaseContext = Pick<IncidentReport, 'caseId' | 'rewardAmount' | 'lastLocationAddress'>;

const DEFAULT_REPLY =
  "Understood. I've updated the investigation dossier with your input. Our field officers near the location hotspot are cross-referencing this with local telemetry logs.";

const RULES: { patterns: RegExp[]; build: (ctx: CaseContext) => string }[] = [
  {
    patterns: [/cctv/, /camera/, /video/, /footage/],
    build: (ctx) =>
      "We've requested high-definition CCTV camera feeds from the adjacent commercial buildings. I will update the timeline as soon as the footage is parsed.",
  },
  {
    patterns: [/police/, /officer/, /warrant/, /precinct/],
    build: (ctx) =>
      `The local precinct has acknowledged Case File ${ctx.caseId}. Officer Miller is currently heading to the location pin.`,
  },
  {
    patterns: [/reward/, /money/, /incentive/],
    build: (ctx) =>
      `The $${ctx.rewardAmount.toLocaleString()} USD recovery reward incentive has been broadcast to certified local repair stations to encourage immediate returns.`,
  },
];

export function getFallbackReply(text: string, currentCase?: Partial<CaseContext>): string {
  const lower = (text || '').toLowerCase();
  const ctx: CaseContext = {
    caseId: currentCase?.caseId || 'ACTIVE-CASE',
    rewardAmount: currentCase?.rewardAmount ?? 500,
    lastLocationAddress: currentCase?.lastLocationAddress || 'the last known location',
  };

  for (const rule of RULES) {
    if (rule.patterns.some((p) => p.test(lower))) {
      return rule.build(ctx);
    }
  }
  return DEFAULT_REPLY;
}
